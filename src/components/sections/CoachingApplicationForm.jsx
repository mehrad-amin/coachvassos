'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import {
  APPLICATION_FIELD_ORDER,
  coachingApplicationConfig,
  INITIAL_APPLICATION_VALUES,
  normalizeCoachingApplication,
  validateApplicationField,
  validateCoachingApplication,
} from '@/config/forms';
import { formatAud } from '@/data/programs';
import {
  readSelectedPackage,
  subscribeSelectedPackage,
} from '@/lib/selectedPackage';

function CheckIcon({ className = '' }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M2.25 6.25L4.75 8.75L9.75 3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SuccessCheckIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="text-accent-soft"
    >
      <path
        d="M5 12.5L9.5 17L19 7.5"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GroupHeading({ index, title, description }) {
  return (
    <div className="border-b border-ink/12 pb-4">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-[6px] bg-ink px-2 font-mono text-[11px] font-normal tracking-[0.04em] text-ink-on-dark">
          {index}
        </span>
        <h3 className="font-display text-[22px] tablet:text-[26px] font-bold uppercase leading-[1.15] tracking-[-0.02em] text-ink">
          {title}
        </h3>
      </div>
      {description ? (
        <p className="mt-2 font-sans text-[14px] leading-[1.45] tracking-[-0.015em] text-ink-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-1.5 font-sans text-[13px] font-medium leading-[1.4] tracking-[-0.01em] text-error"
    >
      <span
        aria-hidden="true"
        className="mt-[5px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-error"
      />
      <span>{message}</span>
    </p>
  );
}

/**
 * Hybrid Reference Input Classes:
 * Matches Framer's translucent-white fill + top-only 6px radius + bottom underline,
 * transitioning to crisp solid white + 2px electric-blue bottom border on focus.
 * Font-size stays >=16px (`text-[16px]`) across all viewports to prevent iOS auto-zoom.
 */
function getTextControlClasses(hasError, isTextarea = false) {
  return [
    'w-full rounded-t-[var(--radius-input)] rounded-b-none border-x-0 border-t-0',
    'px-3.5 py-3 font-sans text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-ink',
    'placeholder:font-normal placeholder:text-ink-secondary/65',
    'transition-[background-color,border-color] duration-200 motion-reduce:transition-none',
    'focus:bg-surface focus:outline-none',
    'focus-visible:ring-2 focus-visible:ring-accent/30',
    isTextarea ? 'min-h-[112px] resize-y' : 'min-h-[48px]',
    hasError
      ? 'border-b-2 border-error bg-error-soft/35 focus:border-error'
      : 'border-b border-ink/40 bg-input-bg hover:bg-surface/65 focus:border-b-2 focus:border-accent',
  ].join(' ');
}

function formatSelectedPlanPrice(selectedPackage) {
  if (!selectedPackage) return '';
  if (selectedPackage.formattedTotalPrice) {
    return selectedPackage.formattedTotalPrice;
  }
  if (typeof selectedPackage.totalPrice === 'number') {
    return formatAud(selectedPackage.totalPrice);
  }
  return '';
}

/**
 * 1:1 Online Coaching Application Form (`#contact`).
 *
 * - Syncs live with `#programs` selection via `src/lib/selectedPackage.js`.
 * - 17 fields organized into 4 scannable editorial groups in a single-page flow.
 * - Accessible native checkboxes (multi-select) and radio buttons (single-select).
 * - Conditional field reveals with stale-value cleanup on deselect.
 * - Custom client-side validation (blur + submit + live clear on edit) with
 *   focus routing, `aria-invalid`, conditional `aria-describedby`, and polite
 *   `aria-live` announcements.
 * - Portfolio demo mode: validates and builds a Google-Sheets-ready normalized
 *   object in frontend memory only (zero external requests, zero persistence).
 */
export default function CoachingApplicationForm() {
  const formHeadingId = useId();
  const formRef = useRef(null);
  const successRef = useRef(null);

  const [values, setValues] = useState(INITIAL_APPLICATION_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [submittedApplication, setSubmittedApplication] = useState(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  // Hydrate and subscribe to `#programs` package selection
  useEffect(() => {
    setSelectedPackage(readSelectedPackage());

    const unsubscribe = subscribeSelectedPackage((payload) => {
      setSelectedPackage(payload);
    });

    return unsubscribe;
  }, []);

  // Expose normalized payload in memory only (for developer/QA inspection without storage)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (submittedApplication) {
      window.__coachRiseLastDemoApplication = submittedApplication;
    } else {
      delete window.__coachRiseLastDemoApplication;
    }
  }, [submittedApplication]);

  const showFitnessGoalsOther = values.fitness_goals.includes('other');
  const showTrainingLocationOther = values.training_location === 'other';
  const showPhysicalLimitationsDetails =
    values.has_physical_limitations === 'yes';
  const showCurrentChallengesOther = values.current_challenges.includes('other');

  function updateFieldErrorIfNeeded(fieldId, nextValues, forceValidate = false) {
    if (!forceValidate && !touched[fieldId] && !hasAttemptedSubmit && !errors[fieldId]) {
      return;
    }

    const nextError = validateApplicationField(fieldId, nextValues);
    setErrors((prev) => {
      if (!nextError && !prev[fieldId]) return prev;
      const updated = { ...prev };
      if (nextError) {
        updated[fieldId] = nextError;
      } else {
        delete updated[fieldId];
      }
      return updated;
    });
  }

  function handleTextChange(fieldId, nextValue) {
    const nextValues = { ...values, [fieldId]: nextValue };
    setValues(nextValues);

    // Non-intrusive: only clear/re-check an existing error while actively typing
    if (errors[fieldId]) {
      updateFieldErrorIfNeeded(fieldId, nextValues, true);
    }
  }

  function handleTextBlur(fieldId) {
    setTouched((prev) => ({ ...prev, [fieldId]: true }));
    const nextError = validateApplicationField(fieldId, values);
    setErrors((prev) => {
      const updated = { ...prev };
      if (nextError) {
        updated[fieldId] = nextError;
      } else {
        delete updated[fieldId];
      }
      return updated;
    });
    if (nextError) {
      setLiveAnnouncement(nextError);
    }
  }

  function handleCheckboxToggle(fieldId, optionValue) {
    const currentList = values[fieldId];
    const isSelected = currentList.includes(optionValue);
    const nextList = isSelected
      ? currentList.filter((item) => item !== optionValue)
      : [...currentList, optionValue];

    const nextValues = { ...values, [fieldId]: nextList };

    // Clean up stale conditional values when "other" is unchecked
    const dependentFieldMap = {
      fitness_goals: 'fitness_goals_other',
      current_challenges: 'current_challenges_other',
    };
    const dependentField = dependentFieldMap[fieldId];
    if (dependentField && !nextList.includes('other')) {
      nextValues[dependentField] = '';
    }

    setValues(nextValues);
    setTouched((prev) => ({ ...prev, [fieldId]: true }));

    setErrors((prev) => {
      const updated = { ...prev };
      const groupError = validateApplicationField(fieldId, nextValues);
      if (groupError) {
        updated[fieldId] = groupError;
      } else {
        delete updated[fieldId];
      }

      if (dependentField && !nextList.includes('other')) {
        delete updated[dependentField];
      }
      return updated;
    });
  }

  function handleRadioChange(fieldId, optionValue) {
    const nextValues = { ...values, [fieldId]: optionValue };

    // Clean up stale conditional values when triggering option is deselected
    if (fieldId === 'training_location' && optionValue !== 'other') {
      nextValues.training_location_other = '';
    }
    if (fieldId === 'has_physical_limitations' && optionValue !== 'yes') {
      nextValues.physical_limitations_details = '';
    }

    setValues(nextValues);
    setTouched((prev) => ({ ...prev, [fieldId]: true }));

    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[fieldId];
      if (fieldId === 'training_location' && optionValue !== 'other') {
        delete updated.training_location_other;
      }
      if (fieldId === 'has_physical_limitations' && optionValue !== 'yes') {
        delete updated.physical_limitations_details;
      }
      return updated;
    });
  }

  function focusFieldById(fieldId) {
    if (typeof document === 'undefined') return;

    // Direct input/textarea match first
    const directEl = document.getElementById(fieldId);
    if (directEl && typeof directEl.focus === 'function') {
      directEl.focus({ preventScroll: false });
      directEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Checkbox / radio group: focus the first input inside the fieldset
    const groupInput = formRef.current?.querySelector(
      `input[name="${fieldId}"]`
    );
    if (groupInput && typeof groupInput.focus === 'function') {
      groupInput.focus({ preventScroll: false });
      groupInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setHasAttemptedSubmit(true);

    const { isValid, errors: validationErrors } =
      validateCoachingApplication(values);

    if (!isValid) {
      setErrors(validationErrors);
      const errorCount = Object.keys(validationErrors).length;
      const firstInvalidField = APPLICATION_FIELD_ORDER.find(
        (id) => Boolean(validationErrors[id])
      );

      setLiveAnnouncement(
        `Please review ${errorCount} highlighted ${errorCount === 1 ? 'field' : 'fields'} before submitting your application.`
      );

      if (firstInvalidField) {
        focusFieldById(firstInvalidField);
      }
      return;
    }

    // Build normalized application object in frontend memory only (no storage, no network)
    const normalized = normalizeCoachingApplication(values, selectedPackage);
    setErrors({});
    setSubmittedApplication(normalized);
    setLiveAnnouncement(
      'Application received. This is a portfolio demo and no details were transmitted or stored.'
    );

    // Move focus to the success card heading for keyboard and screen-reader users
    requestAnimationFrame(() => {
      successRef.current?.focus();
      successRef.current?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
        block: 'start',
      });
    });
  }

  function handleResetDemo() {
    setValues(INITIAL_APPLICATION_VALUES);
    setErrors({});
    setTouched({});
    setHasAttemptedSubmit(false);
    setSubmittedApplication(null);
    setLiveAnnouncement('Application form reset.');
  }

  const { card, selectedPlan, groups, options, success } =
    coachingApplicationConfig;

  const errorCount = Object.keys(errors).length;

  // === Success State ===
  if (submittedApplication) {
    const plan = submittedApplication.selected_program;

    return (
      <div
        ref={successRef}
        tabIndex={-1}
        aria-live="polite"
        data-testid="application-success"
        className="contact-panel-enter rounded-[var(--radius-card)] bg-background p-6 text-ink focus:outline-none sm:p-8 desktop:p-10"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-accent">
            <SuccessCheckIcon />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary">
              {success.eyebrow}
            </p>
            <h3 className="mt-1 font-display text-[30px] tablet:text-[38px] font-bold uppercase leading-[1.05] tracking-[-0.03em] text-ink">
              {success.heading}
            </h3>
          </div>
        </div>

        <p className="mt-6 font-sans text-[16px] desktop:text-[18px] leading-[1.55] tracking-[-0.015em] text-ink text-pretty">
          {success.message}
        </p>

        {/* Submitted Applicant & Plan Recap (from in-memory normalized object) */}
        <div className="mt-6 rounded-[12px] border border-ink/12 bg-surface/75 p-4 sm:p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary">
            Application Summary
          </p>
          <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink-secondary">
                Applicant
              </dt>
              <dd className="mt-0.5 font-sans text-[15px] font-semibold text-ink">
                {submittedApplication.first_name}{' '}
                {submittedApplication.last_name}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink-secondary">
                Location
              </dt>
              <dd className="mt-0.5 font-sans text-[15px] font-medium text-ink">
                {submittedApplication.location}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-mono text-[11px] uppercase tracking-[0.04em] text-ink-secondary">
                Selected Coaching Plan
              </dt>
              <dd className="mt-0.5 font-sans text-[15px] font-semibold text-ink tabular-nums">
                {plan
                  ? `${plan.program_name} — ${plan.duration} · ${formatAud(plan.price)} ${plan.currency}`
                  : selectedPlan.emptyTitle}
              </dd>
            </div>
          </dl>
        </div>

        {/* Clear Portfolio Demo Disclosure */}
        <div className="mt-6 flex items-start gap-3 rounded-[10px] border border-ink/12 bg-surface-warm/70 px-4 py-3.5">
          <span
            aria-hidden="true"
            className="mt-1 h-4 w-1 shrink-0 rounded-[var(--radius-pill-bar)] bg-ink/55"
          />
          <p className="font-sans text-[13px] leading-[1.5] tracking-[-0.01em] text-ink-secondary">
            {success.disclosure}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="primary"
            fullWidthOnMobile
            onClick={handleResetDemo}
          >
            {success.resetLabel}
          </Button>
          <Button
            href="#main-content"
            variant="secondary"
            fullWidthOnMobile
          >
            {success.returnTopLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[var(--radius-card)] bg-background p-5 text-ink sm:p-7 tablet:p-8 desktop:p-10">
      {/* Card Intro */}
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary">
          {card.eyebrow}
        </p>
        <h3
          id={formHeadingId}
          className="mt-1.5 font-display text-[26px] tablet:text-[32px] font-bold uppercase leading-[1.1] tracking-[-0.02em] text-ink"
        >
          {card.title}
        </h3>
        <p className="mt-2 font-sans text-[14px] tablet:text-[15px] leading-[1.45] tracking-[-0.015em] text-ink-secondary">
          {card.subtitle}
        </p>
      </div>

      {/* Selected Coaching Plan Summary (Live-Synced with #programs) */}
      <div
        role="region"
        aria-label={selectedPlan.heading}
        data-testid="selected-coaching-plan"
        className={[
          'mt-6 rounded-[12px] border px-4 py-4 sm:px-5',
          selectedPackage
            ? 'border-ink/15 bg-surface'
            : 'border-ink/12 bg-surface/55',
        ].join(' ')}
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={[
                'mt-0.5 h-10 w-1 shrink-0 rounded-[var(--radius-pill-bar)]',
                selectedPackage ? 'bg-accent' : 'bg-ink/25',
              ].join(' ')}
            />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary">
                {selectedPlan.heading}
              </p>

              {selectedPackage ? (
                <>
                  <p className="mt-1 font-display text-[22px] font-bold uppercase leading-[1.15] tracking-[-0.02em] text-ink">
                    {selectedPackage.serviceTitle}
                  </p>
                  <p className="mt-1 font-sans text-[15px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink tabular-nums">
                    {selectedPackage.durationOrSessions ||
                      selectedPackage.packageLabel}{' '}
                    &middot; {formatSelectedPlanPrice(selectedPackage)}
                    {selectedPackage.formattedEffectivePrice ? (
                      <span className="ml-2 font-mono text-[12px] font-normal text-ink-secondary">
                        ({selectedPackage.formattedEffectivePrice})
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1.5 font-sans text-[12px] leading-[1.45] text-ink-secondary">
                    {selectedPlan.preferenceNote}
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-1 font-sans text-[15px] font-semibold leading-[1.35] text-ink">
                    {selectedPlan.emptyTitle}
                  </p>
                  <p className="mt-1 font-sans text-[13px] leading-[1.45] text-ink-secondary">
                    {selectedPlan.emptyDescription}
                  </p>
                </>
              )}
            </div>
          </div>

          <a
            href="#programs"
            className="w-fit shrink-0 font-mono text-[11px] uppercase tracking-[0.05em] text-accent underline underline-offset-4 transition-colors hover:text-accent-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {selectedPackage
              ? selectedPlan.changeLinkLabel
              : selectedPlan.browseLinkLabel}
          </a>
        </div>
      </div>

      {/* Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={formHeadingId}
        className="mt-8 space-y-10"
      >
        {/* Validation Error Summary Banner (shown only after failed submit) */}
        {hasAttemptedSubmit && errorCount > 0 ? (
          <div
            role="alert"
            className="rounded-[10px] border border-error/30 bg-error-soft/50 px-4 py-3.5 text-error-dark"
          >
            <p className="font-sans text-[14px] font-semibold leading-[1.4]">
              Please complete {errorCount} required{' '}
              {errorCount === 1 ? 'field' : 'fields'} highlighted below.
            </p>
          </div>
        ) : null}

        {/* ============================================================
            SECTION A — YOUR DETAILS
           ============================================================ */}
        <div className="space-y-5">
          <GroupHeading
            index={groups.details.index}
            title={groups.details.title}
            description={groups.details.description}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* 1. First Name */}
            <div>
              <label
                htmlFor="first_name"
                className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
              >
                First Name <span aria-hidden="true" className="text-error">*</span>
              </label>
              <input
                id="first_name"
                name="first_name"
                type="text"
                required
                autoComplete="given-name"
                enterKeyHint="next"
                value={values.first_name}
                onChange={(e) => handleTextChange('first_name', e.target.value)}
                onBlur={() => handleTextBlur('first_name')}
                aria-invalid={errors.first_name ? 'true' : 'false'}
                aria-describedby={
                  errors.first_name ? 'first_name-error' : undefined
                }
                placeholder="Your first name"
                className={getTextControlClasses(Boolean(errors.first_name))}
              />
              <FieldError id="first_name-error" message={errors.first_name} />
            </div>

            {/* 2. Last Name */}
            <div>
              <label
                htmlFor="last_name"
                className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
              >
                Last Name <span aria-hidden="true" className="text-error">*</span>
              </label>
              <input
                id="last_name"
                name="last_name"
                type="text"
                required
                autoComplete="family-name"
                enterKeyHint="next"
                value={values.last_name}
                onChange={(e) => handleTextChange('last_name', e.target.value)}
                onBlur={() => handleTextBlur('last_name')}
                aria-invalid={errors.last_name ? 'true' : 'false'}
                aria-describedby={
                  errors.last_name ? 'last_name-error' : undefined
                }
                placeholder="Your last name"
                className={getTextControlClasses(Boolean(errors.last_name))}
              />
              <FieldError id="last_name-error" message={errors.last_name} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* 3. Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
              >
                Email Address <span aria-hidden="true" className="text-error">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={values.email}
                onChange={(e) => handleTextChange('email', e.target.value)}
                onBlur={() => handleTextBlur('email')}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="you@example.com"
                className={getTextControlClasses(Boolean(errors.email))}
              />
              <FieldError id="email-error" message={errors.email} />
            </div>

            {/* 4. Phone Number */}
            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
              >
                Phone Number <span aria-hidden="true" className="text-error">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                enterKeyHint="next"
                value={values.phone}
                onChange={(e) => handleTextChange('phone', e.target.value)}
                onBlur={() => handleTextBlur('phone')}
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={
                  errors.phone ? 'phone-hint phone-error' : 'phone-hint'
                }
                placeholder="+61 400 000 000"
                className={getTextControlClasses(Boolean(errors.phone))}
              />
              <p
                id="phone-hint"
                className="mt-1.5 font-sans text-[12px] leading-[1.4] text-ink-secondary"
              >
                Include your country code if outside Australia.
              </p>
              <FieldError id="phone-error" message={errors.phone} />
            </div>
          </div>

          {/* 5. Location */}
          <div>
            <label
              htmlFor="location"
              className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
            >
              Where are you based?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              required
              enterKeyHint="next"
              value={values.location}
              onChange={(e) => handleTextChange('location', e.target.value)}
              onBlur={() => handleTextBlur('location')}
              aria-invalid={errors.location ? 'true' : 'false'}
              aria-describedby={errors.location ? 'location-error' : undefined}
              placeholder="City, State / Region, Country"
              className={getTextControlClasses(Boolean(errors.location))}
            />
            <FieldError id="location-error" message={errors.location} />
          </div>
        </div>

        {/* ============================================================
            SECTION B — YOUR FITNESS GOALS
           ============================================================ */}
        <div className="space-y-6">
          <GroupHeading
            index={groups.goals.index}
            title={groups.goals.title}
            description={groups.goals.description}
          />

          {/* 6. Fitness Goals (Multi-select checkboxes) */}
          <fieldset
            aria-invalid={errors.fitness_goals ? 'true' : 'false'}
            aria-describedby={
              errors.fitness_goals
                ? 'fitness_goals-hint fitness_goals-error'
                : 'fitness_goals-hint'
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              What is your main fitness goal?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>
            <p
              id="fitness_goals-hint"
              className="mt-1 font-sans text-[12px] leading-[1.4] text-ink-secondary"
            >
              Select all that apply.
            </p>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {options.fitness_goals.map((option) => {
                const isChecked = values.fitness_goals.includes(option.value);
                const inputId = `fitness_goals-${option.value}`;
                const isOther = option.value === 'other';

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[8px] border px-3.5 py-2.5',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isChecked
                        ? 'border-ink bg-surface text-ink'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="fitness_goals"
                      type="checkbox"
                      value={option.value}
                      checked={isChecked}
                      onChange={() =>
                        handleCheckboxToggle('fitness_goals', option.value)
                      }
                      aria-controls={
                        isOther ? 'fitness_goals_other-wrapper' : undefined
                      }
                      aria-expanded={
                        isOther ? showFitnessGoalsOther : undefined
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={[
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors',
                        isChecked
                          ? 'border-accent bg-accent text-accent-soft'
                          : 'border-ink/35 bg-surface',
                      ].join(' ')}
                    >
                      {isChecked ? <CheckIcon /> : null}
                    </span>
                    <span className="font-sans text-[14px] font-medium leading-[1.35] tracking-[-0.01em]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="fitness_goals-error"
              message={errors.fitness_goals}
            />

            {/* Conditional: Fitness Goals Other */}
            {showFitnessGoalsOther ? (
              <div
                id="fitness_goals_other-wrapper"
                className="contact-panel-enter mt-4 rounded-[10px] border border-ink/12 bg-surface/55 p-4"
              >
                <label
                  htmlFor="fitness_goals_other"
                  className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
                >
                  Please tell me about your goal.{' '}
                  <span aria-hidden="true" className="text-error">*</span>
                </label>
                <input
                  id="fitness_goals_other"
                  name="fitness_goals_other"
                  type="text"
                  required
                  value={values.fitness_goals_other}
                  onChange={(e) =>
                    handleTextChange('fitness_goals_other', e.target.value)
                  }
                  onBlur={() => handleTextBlur('fitness_goals_other')}
                  aria-invalid={errors.fitness_goals_other ? 'true' : 'false'}
                  aria-describedby={
                    errors.fitness_goals_other
                      ? 'fitness_goals_other-error'
                      : undefined
                  }
                  placeholder="Describe your specific goal"
                  className={getTextControlClasses(
                    Boolean(errors.fitness_goals_other)
                  )}
                />
                <FieldError
                  id="fitness_goals_other-error"
                  message={errors.fitness_goals_other}
                />
              </div>
            ) : null}
          </fieldset>

          {/* 7. Goal Details */}
          <div>
            <label
              htmlFor="goal_details"
              className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
            >
              Tell me a little more about what you want to accomplish.{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <p
              id="goal_details-hint"
              className="mb-2 font-sans text-[12px] leading-[1.45] text-ink-secondary"
            >
              Share what you want to achieve and what real progress would mean
              to you.
            </p>
            <textarea
              id="goal_details"
              name="goal_details"
              rows={4}
              required
              value={values.goal_details}
              onChange={(e) => handleTextChange('goal_details', e.target.value)}
              onBlur={() => handleTextBlur('goal_details')}
              aria-invalid={errors.goal_details ? 'true' : 'false'}
              aria-describedby={
                errors.goal_details
                  ? 'goal_details-hint goal_details-error'
                  : 'goal_details-hint'
              }
              placeholder="For example: building lean muscle, feeling stronger in the gym, dropping body fat sustainably, or feeling more confident in my routine..."
              className={getTextControlClasses(
                Boolean(errors.goal_details),
                true
              )}
            />
            <FieldError id="goal_details-error" message={errors.goal_details} />
          </div>

          {/* 8. Current Fitness Level (Single-select radio) */}
          <fieldset
            aria-invalid={errors.fitness_level ? 'true' : 'false'}
            aria-describedby={
              errors.fitness_level ? 'fitness_level-error' : undefined
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              How would you describe your current fitness level?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {options.fitness_level.map((option) => {
                const isSelected = values.fitness_level === option.value;
                const inputId = `fitness_level-${option.value}`;

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[8px] border px-3.5 py-2.5',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isSelected
                        ? 'border-ink bg-surface text-ink'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="fitness_level"
                      type="radio"
                      value={option.value}
                      checked={isSelected}
                      onChange={() =>
                        handleRadioChange('fitness_level', option.value)
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={[
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                        isSelected
                          ? 'border-accent bg-surface'
                          : 'border-ink/35 bg-surface',
                      ].join(' ')}
                    >
                      {isSelected ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                      ) : null}
                    </span>
                    <span className="font-sans text-[14px] font-medium leading-[1.35] tracking-[-0.01em]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="fitness_level-error"
              message={errors.fitness_level}
            />
          </fieldset>

          {/* 9. Training Days Per Week (Single-select radio) */}
          <fieldset
            aria-invalid={errors.training_days_per_week ? 'true' : 'false'}
            aria-describedby={
              errors.training_days_per_week
                ? 'training_days_per_week-error'
                : undefined
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              How many days per week can you realistically commit to working
              out? <span aria-hidden="true" className="text-error">*</span>
            </legend>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {options.training_days_per_week.map((option) => {
                const isSelected =
                  values.training_days_per_week === option.value;
                const inputId = `training_days_per_week-${option.value}`;

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[8px] border px-3 py-2.5 text-center',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isSelected
                        ? 'border-ink bg-ink text-ink-on-dark'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="training_days_per_week"
                      type="radio"
                      value={option.value}
                      checked={isSelected}
                      onChange={() =>
                        handleRadioChange(
                          'training_days_per_week',
                          option.value
                        )
                      }
                      className="sr-only"
                    />
                    {isSelected ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-1.5 top-2.5 bottom-2.5 w-1 rounded-[var(--radius-pill-bar)] bg-accent-soft"
                      />
                    ) : null}
                    <span className="font-sans text-[14px] font-semibold leading-[1.3] tracking-[-0.01em]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="training_days_per_week-error"
              message={errors.training_days_per_week}
            />
          </fieldset>
        </div>

        {/* ============================================================
            SECTION C — YOUR TRAINING & LIFESTYLE
           ============================================================ */}
        <div className="space-y-6">
          <GroupHeading
            index={groups.training.index}
            title={groups.training.title}
            description={groups.training.description}
          />

          {/* 10. Training Location (Single-select radio) */}
          <fieldset
            aria-invalid={errors.training_location ? 'true' : 'false'}
            aria-describedby={
              errors.training_location ? 'training_location-error' : undefined
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              Where will you be training?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {options.training_location.map((option) => {
                const isSelected = values.training_location === option.value;
                const inputId = `training_location-${option.value}`;
                const isOther = option.value === 'other';

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[8px] border px-3.5 py-2.5',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isSelected
                        ? 'border-ink bg-surface text-ink'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="training_location"
                      type="radio"
                      value={option.value}
                      checked={isSelected}
                      onChange={() =>
                        handleRadioChange('training_location', option.value)
                      }
                      aria-controls={
                        isOther ? 'training_location_other-wrapper' : undefined
                      }
                      aria-expanded={
                        isOther ? showTrainingLocationOther : undefined
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={[
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                        isSelected
                          ? 'border-accent bg-surface'
                          : 'border-ink/35 bg-surface',
                      ].join(' ')}
                    >
                      {isSelected ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                      ) : null}
                    </span>
                    <span className="font-sans text-[14px] font-medium leading-[1.35] tracking-[-0.01em]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="training_location-error"
              message={errors.training_location}
            />

            {/* Conditional: Training Location Other (Optional) */}
            {showTrainingLocationOther ? (
              <div
                id="training_location_other-wrapper"
                className="contact-panel-enter mt-4 rounded-[10px] border border-ink/12 bg-surface/55 p-4"
              >
                <label
                  htmlFor="training_location_other"
                  className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
                >
                  Tell me a little more about your training setup.{' '}
                  <span className="font-normal text-ink-secondary">
                    (Optional)
                  </span>
                </label>
                <input
                  id="training_location_other"
                  name="training_location_other"
                  type="text"
                  value={values.training_location_other}
                  onChange={(e) =>
                    handleTextChange('training_location_other', e.target.value)
                  }
                  placeholder="For example: apartment gym, outdoor park, or travel setup"
                  className={getTextControlClasses(false)}
                />
              </div>
            ) : null}
          </fieldset>

          {/* 11. Physical Limitations (Single-select radio + required conditional textarea) */}
          <fieldset
            aria-invalid={errors.has_physical_limitations ? 'true' : 'false'}
            aria-describedby={
              errors.has_physical_limitations
                ? 'has_physical_limitations-error'
                : undefined
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              Do you currently have any injuries, pain, or physical limitations
              that may affect your training?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:max-w-[320px]">
              {options.has_physical_limitations.map((option) => {
                const isSelected =
                  values.has_physical_limitations === option.value;
                const inputId = `has_physical_limitations-${option.value}`;
                const isYes = option.value === 'yes';

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[8px] border px-4 py-2.5 text-center',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isSelected
                        ? 'border-ink bg-ink text-ink-on-dark'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="has_physical_limitations"
                      type="radio"
                      value={option.value}
                      checked={isSelected}
                      onChange={() =>
                        handleRadioChange(
                          'has_physical_limitations',
                          option.value
                        )
                      }
                      aria-controls={
                        isYes ? 'physical_limitations_details-wrapper' : undefined
                      }
                      aria-expanded={
                        isYes ? showPhysicalLimitationsDetails : undefined
                      }
                      className="sr-only"
                    />
                    {isSelected ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-1.5 top-2.5 bottom-2.5 w-1 rounded-[var(--radius-pill-bar)] bg-accent-soft"
                      />
                    ) : null}
                    <span className="font-sans text-[14px] font-semibold leading-[1.3]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="has_physical_limitations-error"
              message={errors.has_physical_limitations}
            />

            {/* Conditional: Physical Limitations Details (Required when Yes) */}
            {showPhysicalLimitationsDetails ? (
              <div
                id="physical_limitations_details-wrapper"
                className="contact-panel-enter mt-4 rounded-[10px] border border-ink/12 bg-surface/55 p-4"
              >
                <label
                  htmlFor="physical_limitations_details"
                  className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
                >
                  Please briefly describe any injuries, pain, or limitations I
                  should be aware of.{' '}
                  <span aria-hidden="true" className="text-error">*</span>
                </label>
                <p
                  id="physical_limitations_details-hint"
                  className="mb-2 font-sans text-[12px] leading-[1.45] text-ink-secondary"
                >
                  A short summary is plenty — no detailed medical history
                  needed.
                </p>
                <textarea
                  id="physical_limitations_details"
                  name="physical_limitations_details"
                  rows={3}
                  required
                  value={values.physical_limitations_details}
                  onChange={(e) =>
                    handleTextChange(
                      'physical_limitations_details',
                      e.target.value
                    )
                  }
                  onBlur={() => handleTextBlur('physical_limitations_details')}
                  aria-invalid={
                    errors.physical_limitations_details ? 'true' : 'false'
                  }
                  aria-describedby={
                    errors.physical_limitations_details
                      ? 'physical_limitations_details-hint physical_limitations_details-error'
                      : 'physical_limitations_details-hint'
                  }
                  placeholder="For example: lower back tightness, shoulder discomfort on overhead pressing, or knee sensitivity..."
                  className={getTextControlClasses(
                    Boolean(errors.physical_limitations_details),
                    true
                  )}
                />
                <FieldError
                  id="physical_limitations_details-error"
                  message={errors.physical_limitations_details}
                />
              </div>
            ) : null}
          </fieldset>

          {/* 12. Nutrition Guidance (Single-select radio) */}
          <fieldset
            aria-invalid={errors.nutrition_guidance ? 'true' : 'false'}
            aria-describedby={
              errors.nutrition_guidance ? 'nutrition_guidance-error' : undefined
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              Would you like nutrition guidance included with your coaching?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {options.nutrition_guidance.map((option) => {
                const isSelected = values.nutrition_guidance === option.value;
                const inputId = `nutrition_guidance-${option.value}`;

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-[8px] border px-3.5 py-2.5 text-center',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isSelected
                        ? 'border-ink bg-ink text-ink-on-dark'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="nutrition_guidance"
                      type="radio"
                      value={option.value}
                      checked={isSelected}
                      onChange={() =>
                        handleRadioChange('nutrition_guidance', option.value)
                      }
                      className="sr-only"
                    />
                    {isSelected ? (
                      <span
                        aria-hidden="true"
                        className="absolute left-1.5 top-2.5 bottom-2.5 w-1 rounded-[var(--radius-pill-bar)] bg-accent-soft"
                      />
                    ) : null}
                    <span className="font-sans text-[14px] font-semibold leading-[1.3]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="nutrition_guidance-error"
              message={errors.nutrition_guidance}
            />
          </fieldset>

          {/* 13. Current Challenges (Multi-select checkboxes) */}
          <fieldset
            aria-invalid={errors.current_challenges ? 'true' : 'false'}
            aria-describedby={
              errors.current_challenges
                ? 'current_challenges-hint current_challenges-error'
                : 'current_challenges-hint'
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              What do you struggle with the most right now?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>
            <p
              id="current_challenges-hint"
              className="mt-1 font-sans text-[12px] leading-[1.4] text-ink-secondary"
            >
              Select all that apply.
            </p>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {options.current_challenges.map((option) => {
                const isChecked = values.current_challenges.includes(
                  option.value
                );
                const inputId = `current_challenges-${option.value}`;
                const isOther = option.value === 'other';

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[8px] border px-3.5 py-2.5',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isChecked
                        ? 'border-ink bg-surface text-ink'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="current_challenges"
                      type="checkbox"
                      value={option.value}
                      checked={isChecked}
                      onChange={() =>
                        handleCheckboxToggle('current_challenges', option.value)
                      }
                      aria-controls={
                        isOther ? 'current_challenges_other-wrapper' : undefined
                      }
                      aria-expanded={
                        isOther ? showCurrentChallengesOther : undefined
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={[
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors',
                        isChecked
                          ? 'border-accent bg-accent text-accent-soft'
                          : 'border-ink/35 bg-surface',
                      ].join(' ')}
                    >
                      {isChecked ? <CheckIcon /> : null}
                    </span>
                    <span className="font-sans text-[14px] font-medium leading-[1.35] tracking-[-0.01em]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="current_challenges-error"
              message={errors.current_challenges}
            />

            {/* Conditional: Current Challenges Other (Optional) */}
            {showCurrentChallengesOther ? (
              <div
                id="current_challenges_other-wrapper"
                className="contact-panel-enter mt-4 rounded-[10px] border border-ink/12 bg-surface/55 p-4"
              >
                <label
                  htmlFor="current_challenges_other"
                  className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
                >
                  Tell me a little more about your current challenges.{' '}
                  <span className="font-normal text-ink-secondary">
                    (Optional)
                  </span>
                </label>
                <input
                  id="current_challenges_other"
                  name="current_challenges_other"
                  type="text"
                  value={values.current_challenges_other}
                  onChange={(e) =>
                    handleTextChange('current_challenges_other', e.target.value)
                  }
                  placeholder="Share any other obstacle you are working through"
                  className={getTextControlClasses(false)}
                />
              </div>
            ) : null}
          </fieldset>

          {/* 14. Previous Experience (Required textarea) */}
          <div>
            <label
              htmlFor="previous_experience"
              className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
            >
              What have you tried in the past, and what do you feel has kept you
              from reaching your goals?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </label>
            <textarea
              id="previous_experience"
              name="previous_experience"
              rows={4}
              required
              value={values.previous_experience}
              onChange={(e) =>
                handleTextChange('previous_experience', e.target.value)
              }
              onBlur={() => handleTextBlur('previous_experience')}
              aria-invalid={errors.previous_experience ? 'true' : 'false'}
              aria-describedby={
                errors.previous_experience
                  ? 'previous_experience-error'
                  : undefined
              }
              placeholder="Share previous routines, programs, or obstacles that made it hard to stay consistent or see results..."
              className={getTextControlClasses(
                Boolean(errors.previous_experience),
                true
              )}
            />
            <FieldError
              id="previous_experience-error"
              message={errors.previous_experience}
            />
          </div>
        </div>

        {/* ============================================================
            SECTION D — COACHING & NEXT STEPS
           ============================================================ */}
        <div className="space-y-6">
          <GroupHeading
            index={groups.nextSteps.index}
            title={groups.nextSteps.title}
            description={groups.nextSteps.description}
          />

          {/* 15. Coaching App Readiness (Single-select radio) */}
          <fieldset
            aria-invalid={errors.coaching_app_readiness ? 'true' : 'false'}
            aria-describedby={
              errors.coaching_app_readiness
                ? 'coaching_app_readiness-error'
                : undefined
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              Are you willing to track your workouts and communicate with me
              through the coaching app?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>

            <div className="mt-3 grid grid-cols-1 gap-2.5">
              {options.coaching_app_readiness.map((option) => {
                const isSelected =
                  values.coaching_app_readiness === option.value;
                const inputId = `coaching_app_readiness-${option.value}`;

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[8px] border px-3.5 py-2.5',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isSelected
                        ? 'border-ink bg-surface text-ink'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="coaching_app_readiness"
                      type="radio"
                      value={option.value}
                      checked={isSelected}
                      onChange={() =>
                        handleRadioChange(
                          'coaching_app_readiness',
                          option.value
                        )
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={[
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                        isSelected
                          ? 'border-accent bg-surface'
                          : 'border-ink/35 bg-surface',
                      ].join(' ')}
                    >
                      {isSelected ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                      ) : null}
                    </span>
                    <span className="font-sans text-[14px] font-medium leading-[1.35] tracking-[-0.01em]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="coaching_app_readiness-error"
              message={errors.coaching_app_readiness}
            />
          </fieldset>

          {/* 16. Starting Timeframe (Single-select radio) */}
          <fieldset
            aria-invalid={errors.starting_timeframe ? 'true' : 'false'}
            aria-describedby={
              errors.starting_timeframe ? 'starting_timeframe-error' : undefined
            }
          >
            <legend className="font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink">
              When are you looking to start?{' '}
              <span aria-hidden="true" className="text-error">*</span>
            </legend>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {options.starting_timeframe.map((option) => {
                const isSelected = values.starting_timeframe === option.value;
                const inputId = `starting_timeframe-${option.value}`;

                return (
                  <label
                    key={option.value}
                    htmlFor={inputId}
                    className={[
                      'relative flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[8px] border px-3.5 py-2.5',
                      'transition-colors duration-150 motion-reduce:transition-none touch-manipulation',
                      'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                      isSelected
                        ? 'border-ink bg-surface text-ink'
                        : 'border-ink/15 bg-surface/45 text-ink hover:border-ink/35 hover:bg-surface/80',
                    ].join(' ')}
                  >
                    <input
                      id={inputId}
                      name="starting_timeframe"
                      type="radio"
                      value={option.value}
                      checked={isSelected}
                      onChange={() =>
                        handleRadioChange('starting_timeframe', option.value)
                      }
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={[
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                        isSelected
                          ? 'border-accent bg-surface'
                          : 'border-ink/35 bg-surface',
                      ].join(' ')}
                    >
                      {isSelected ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                      ) : null}
                    </span>
                    <span className="font-sans text-[14px] font-medium leading-[1.35] tracking-[-0.01em]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
            <FieldError
              id="starting_timeframe-error"
              message={errors.starting_timeframe}
            />
          </fieldset>

          {/* 17. Additional Notes (Optional textarea) */}
          <div>
            <label
              htmlFor="additional_notes"
              className="mb-1.5 block font-sans text-[14px] font-medium leading-[1.4] tracking-[-0.015em] text-ink"
            >
              Is there anything else you&apos;d like me to know before I reach
              out?{' '}
              <span className="font-normal text-ink-secondary">(Optional)</span>
            </label>
            <textarea
              id="additional_notes"
              name="additional_notes"
              rows={3}
              value={values.additional_notes}
              onChange={(e) =>
                handleTextChange('additional_notes', e.target.value)
              }
              placeholder="Schedule notes, questions about coaching, or anything else helpful for Joel to know..."
              className={getTextControlClasses(false, true)}
            />
          </div>
        </div>

        {/* Submit Action */}
        <div className="border-t border-ink/12 pt-6">
          <Button type="submit" variant="primary" fullWidth>
            {card.submitLabel}
          </Button>
          <p className="mt-3 text-center font-sans text-[12px] leading-[1.5] text-ink-secondary">
            {card.demoFootnote}
          </p>
        </div>
      </form>

      {/* Polite Screen-Reader Live Region */}
      <p className="sr-only" role="status" aria-live="polite">
        {liveAnnouncement}
      </p>
    </div>
  );
}

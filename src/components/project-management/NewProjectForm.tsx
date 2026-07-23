"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  useMemo,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";

import { useI18n } from "@/components/i18n/LocaleProvider";
import { Card } from "@/components/ui/Card";
import { createLocalProject } from "@/lib/project-management/local-projects";

type StepId = 1 | 2 | 3 | 4 | 5 | 6;

type RequirementKey =
  | "backgroundMusic"
  | "paging"
  | "voiceAlarm"
  | "conference"
  | "livePerformance"
  | "retail"
  | "hospitality"
  | "education"
  | "industrial"
  | "other";

type UploadKind = "images" | "videos" | "pdf";

type WizardData = {
  customerName: string;
  contactPerson: string;
  companyName: string;
  emailAddress: string;
  phoneNumber: string;
  projectName: string;
  projectType: string;
  projectDescription: string;
  address: string;
  buildingType: string;
  numberOfFloors: string;
  indoorOutdoor: string;
  areaSqm: string;
  systemRequirements: Record<RequirementKey, boolean>;
  uploads: Record<UploadKind, string[]>;
};

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
  optional?: boolean;
  optionalLabel?: string;
  min?: string;
};

type SelectProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  error?: string;
};

type StepMeta = {
  id: StepId;
  icon: string;
  key: "customer" | "project" | "site" | "requirements" | "files" | "review";
};

type WizardText = {
  optionalLabel: string;
  stepLabel: string;
  statusDraft: string;
  actions: {
    next: string;
    previous: string;
    saveDraft: string;
    create: string;
    creating: string;
  };
  validation: {
    required: string;
    invalidEmail: string;
    oneRequirement: string;
  };
  steps: Record<StepMeta["key"], { title: string; subtitle: string }>;
  fields: {
    customerName: string;
    contactPerson: string;
    companyName: string;
    emailAddress: string;
    phoneNumber: string;
    projectName: string;
    projectType: string;
    projectDescription: string;
    address: string;
    buildingType: string;
    numberOfFloors: string;
    indoorOutdoor: string;
    areaSqm: string;
  };
  placeholders: {
    customerName: string;
    contactPerson: string;
    companyName: string;
    emailAddress: string;
    phoneNumber: string;
    projectName: string;
    projectDescription: string;
    address: string;
    numberOfFloors: string;
    areaSqm: string;
  };
  options: {
    projectType: string[];
    buildingType: string[];
    indoorOutdoor: string[];
  };
  requirements: Record<RequirementKey, string>;
  files: {
    images: string;
    videos: string;
    pdf: string;
    helper: string;
    empty: string;
  };
  review: {
    title: string;
    customerInfo: string;
    projectInfo: string;
    siteInfo: string;
    requirementsInfo: string;
    filesInfo: string;
    none: string;
  };
};

const STEP_META: StepMeta[] = [
  { id: 1, icon: "👤", key: "customer" },
  { id: 2, icon: "📋", key: "project" },
  { id: 3, icon: "🏢", key: "site" },
  { id: 4, icon: "🔊", key: "requirements" },
  { id: 5, icon: "📁", key: "files" },
  { id: 6, icon: "✅", key: "review" },
];

const REQUIREMENT_KEYS: RequirementKey[] = [
  "backgroundMusic",
  "paging",
  "voiceAlarm",
  "conference",
  "livePerformance",
  "retail",
  "hospitality",
  "education",
  "industrial",
  "other",
];

const INITIAL_DATA: WizardData = {
  customerName: "",
  contactPerson: "",
  companyName: "",
  emailAddress: "",
  phoneNumber: "",
  projectName: "",
  projectType: "",
  projectDescription: "",
  address: "",
  buildingType: "",
  numberOfFloors: "",
  indoorOutdoor: "",
  areaSqm: "",
  systemRequirements: {
    backgroundMusic: false,
    paging: false,
    voiceAlarm: false,
    conference: false,
    livePerformance: false,
    retail: false,
    hospitality: false,
    education: false,
    industrial: false,
    other: false,
  },
  uploads: {
    images: [],
    videos: [],
    pdf: [],
  },
};

function WizardTextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  optional,
  optionalLabel,
  min,
}: FieldProps) {
  return (
    <label htmlFor={id} className="flex w-full flex-col gap-2">
      <span className="text-sm font-semibold text-slate-200">
        {label}
        {optional ? <span className="ms-2 text-xs font-medium text-slate-500">({optionalLabel})</span> : null}
      </span>
      <input
        id={id}
        type={type}
        min={min}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`h-12 rounded-xl border bg-slate-950/55 px-4 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/35 focus:border-cyan-300/55 focus:ring-2 focus:ring-cyan-300/20 ${
          error ? "border-rose-300/70" : "border-white/20"
        }`}
      />
      {error ? <span className="text-xs text-rose-300">{error}</span> : null}
    </label>
  );
}

function WizardSelectField({ id, label, value, onChange, options, error }: SelectProps) {
  return (
    <label htmlFor={id} className="flex w-full flex-col gap-2">
      <span className="text-sm font-semibold text-slate-200">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`h-12 rounded-xl border bg-slate-950/55 px-4 text-sm text-slate-100 outline-none transition-all duration-200 hover:border-white/35 focus:border-cyan-300/55 focus:ring-2 focus:ring-cyan-300/20 ${
          error ? "border-rose-300/70" : "border-white/20"
        }`}
      >
        <option value="" disabled>
          -
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error ? <span className="text-xs text-rose-300">{error}</span> : null}
    </label>
  );
}

function UploadCard({
  title,
  helper,
  files,
  onDrop,
  onChange,
}: {
  title: string;
  helper: string;
  files: string[];
  onDrop: (event: DragEvent<HTMLLabelElement>) => void;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const [dragging, setDragging] = useState(false);

  return (
    <label
      className={`relative flex min-h-44 cursor-pointer flex-col justify-between rounded-2xl border p-4 transition-all duration-200 ${
        dragging
          ? "border-cyan-300/60 bg-cyan-300/10"
          : "border-white/20 bg-slate-900/55 hover:border-white/35 hover:bg-slate-900/70"
      }`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        onDrop(event);
      }}
    >
      <input
        type="file"
        className="absolute inset-0 opacity-0"
        multiple
        onChange={onChange}
      />
      <div>
        <p className="text-sm font-semibold text-slate-100">{title}</p>
        <p className="mt-1 text-xs text-slate-400">{helper}</p>
      </div>
      <div className="mt-3 space-y-1">
        {files.length > 0
          ? files.map((name) => (
              <p key={name} className="truncate text-xs text-cyan-100">
                {name}
              </p>
            ))
          : null}
      </div>
    </label>
  );
}

function ReviewBlock({ title, rows }: { title: string; rows: Array<[string, string]> }) {
  return (
    <section className="rounded-2xl border border-white/20 bg-slate-900/50 p-4">
      <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
      <div className="mt-3 space-y-1.5">
        {rows.map(([key, value]) => (
          <div key={key} className="flex items-start justify-between gap-3 text-sm">
            <span className="text-slate-400">{key}</span>
            <span className="max-w-[62%] text-end text-slate-100">{value || "-"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function NewProjectForm() {
  const router = useRouter();
  const { locale, direction, dictionary } = useI18n();
  const copy = dictionary.newProjectWizard as WizardText;
  const [step, setStep] = useState<StepId>(1);
  const [formData, setFormData] = useState<WizardData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draftSavedAt, setDraftSavedAt] = useState<string>("");

  const progress = (step / STEP_META.length) * 100;

  const activeStepMeta = STEP_META.find((item) => item.id === step) ?? STEP_META[0];
  const activeStepCopy = copy.steps[activeStepMeta.key];

  const selectedRequirements = useMemo(() => {
    return REQUIREMENT_KEYS.filter((key) => formData.systemRequirements[key]).map(
      (key) => copy.requirements[key],
    );
  }, [formData.systemRequirements, copy.requirements]);

  const updateField = <K extends keyof WizardData>(key: K, value: WizardData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const setRequirement = (key: RequirementKey) => {
    setFormData((prev) => ({
      ...prev,
      systemRequirements: {
        ...prev.systemRequirements,
        [key]: !prev.systemRequirements[key],
      },
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.systemRequirements;
      return next;
    });
  };

  const setUploads = (kind: UploadKind, files: FileList | null) => {
    const names = Array.from(files ?? []).map((file) => file.name);
    setFormData((prev) => ({
      ...prev,
      uploads: {
        ...prev.uploads,
        [kind]: names,
      },
    }));
  };

  const validateEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

  const validateCurrentStep = () => {
    const nextErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.customerName.trim()) nextErrors.customerName = copy.validation.required;
      if (!formData.contactPerson.trim()) nextErrors.contactPerson = copy.validation.required;
      if (!formData.emailAddress.trim()) {
        nextErrors.emailAddress = copy.validation.required;
      } else if (!validateEmail(formData.emailAddress)) {
        nextErrors.emailAddress = copy.validation.invalidEmail;
      }
      if (!formData.phoneNumber.trim()) nextErrors.phoneNumber = copy.validation.required;
    }

    if (step === 2) {
      if (!formData.projectName.trim()) nextErrors.projectName = copy.validation.required;
      if (!formData.projectType.trim()) nextErrors.projectType = copy.validation.required;
      if (!formData.projectDescription.trim()) {
        nextErrors.projectDescription = copy.validation.required;
      }
    }

    if (step === 3) {
      if (!formData.address.trim()) nextErrors.address = copy.validation.required;
      if (!formData.buildingType.trim()) nextErrors.buildingType = copy.validation.required;
      if (!formData.numberOfFloors.trim()) nextErrors.numberOfFloors = copy.validation.required;
      if (!formData.indoorOutdoor.trim()) nextErrors.indoorOutdoor = copy.validation.required;
      if (!formData.areaSqm.trim()) nextErrors.areaSqm = copy.validation.required;
    }

    if (step === 4) {
      const hasRequirement = REQUIREMENT_KEYS.some((key) => formData.systemRequirements[key]);
      if (!hasRequirement) {
        nextErrors.systemRequirements = copy.validation.oneRequirement;
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateCurrentStep()) {
      return;
    }

    if (step < 6) {
      setStep((prev) => (prev + 1) as StepId);
    }
  };

  const goPrevious = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as StepId);
      setErrors({});
    }
  };

  const saveDraft = () => {
    window.localStorage.setItem("soundarchitect.newProjectWizard", JSON.stringify(formData));
    setDraftSavedAt(new Date().toLocaleTimeString(locale === "he" ? "he-IL" : "en-US"));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (step < 6) {
      goNext();
      return;
    }

    setIsSubmitting(true);

    const created = createLocalProject({
      projectName: formData.projectName,
      customer: formData.customerName,
      businessType: formData.projectType,
      projectDescription: formData.projectDescription,
      address: formData.address,
      buildingTypeDetail: formData.buildingType,
      numberOfFloors: Number(formData.numberOfFloors || 0),
      indoorOutdoor: formData.indoorOutdoor,
      areaSqm: Number(formData.areaSqm || 0),
      requirements: selectedRequirements,
    });

    setIsSubmitting(false);
    router.push(`/projects/${created.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <Card className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

        <form onSubmit={handleSubmit} dir={direction} className="relative space-y-6">
          <header className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200/80">
                  {copy.stepLabel} {step} / {STEP_META.length}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-100 sm:text-xl">
                  {activeStepMeta.icon} {activeStepCopy.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{activeStepCopy.subtitle}</p>
              </div>

              <motion.button
                type="button"
                onClick={saveDraft}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="h-10 rounded-xl border border-white/20 px-4 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white"
              >
                {copy.actions.saveDraft}
              </motion.button>
            </div>

            {draftSavedAt ? (
              <p className="text-xs text-cyan-200/75">{copy.actions.saveDraft}: {draftSavedAt}</p>
            ) : null}

            <div className="rounded-2xl border border-white/15 bg-slate-900/60 p-4">
              <div className="mb-3 h-2 overflow-hidden rounded-full bg-slate-800/85">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-300"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.28, ease: "easeInOut" }}
                />
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {STEP_META.map((item) => {
                  const isActive = item.id === step;
                  const isComplete = item.id < step;

                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border px-3 py-2 text-sm font-semibold transition ${
                        isActive
                          ? "border-cyan-300/55 bg-cyan-400/15 text-cyan-100"
                          : isComplete
                            ? "border-emerald-300/30 bg-emerald-400/10 text-emerald-100"
                            : "border-white/15 bg-white/[0.03] text-slate-300"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span>{isComplete ? "✓" : item.icon}</span>
                        <span>{copy.steps[item.key].title}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: direction === "rtl" ? -16 : 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === "rtl" ? 16 : -16 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              {step === 1 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <WizardTextField
                    id="customerName"
                    label={copy.fields.customerName}
                    value={formData.customerName}
                    onChange={(value) => updateField("customerName", value)}
                    placeholder={copy.placeholders.customerName}
                    error={errors.customerName}
                  />
                  <WizardTextField
                    id="contactPerson"
                    label={copy.fields.contactPerson}
                    value={formData.contactPerson}
                    onChange={(value) => updateField("contactPerson", value)}
                    placeholder={copy.placeholders.contactPerson}
                    error={errors.contactPerson}
                  />
                  <WizardTextField
                    id="companyName"
                    label={copy.fields.companyName}
                    value={formData.companyName}
                    onChange={(value) => updateField("companyName", value)}
                    placeholder={copy.placeholders.companyName}
                    optional
                    optionalLabel={copy.optionalLabel}
                  />
                  <WizardTextField
                    id="phoneNumber"
                    label={copy.fields.phoneNumber}
                    value={formData.phoneNumber}
                    onChange={(value) => updateField("phoneNumber", value)}
                    placeholder={copy.placeholders.phoneNumber}
                    error={errors.phoneNumber}
                  />
                  <div className="sm:col-span-2">
                    <WizardTextField
                      id="emailAddress"
                      label={copy.fields.emailAddress}
                      value={formData.emailAddress}
                      onChange={(value) => updateField("emailAddress", value)}
                      placeholder={copy.placeholders.emailAddress}
                      error={errors.emailAddress}
                      type="email"
                    />
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <WizardTextField
                    id="projectName"
                    label={copy.fields.projectName}
                    value={formData.projectName}
                    onChange={(value) => updateField("projectName", value)}
                    placeholder={copy.placeholders.projectName}
                    error={errors.projectName}
                  />
                  <WizardSelectField
                    id="projectType"
                    label={copy.fields.projectType}
                    value={formData.projectType}
                    onChange={(value) => updateField("projectType", value)}
                    options={copy.options.projectType}
                    error={errors.projectType}
                  />
                  <label className="sm:col-span-2" htmlFor="projectDescription">
                    <span className="mb-2 block text-sm font-semibold text-slate-200">
                      {copy.fields.projectDescription}
                    </span>
                    <textarea
                      id="projectDescription"
                      rows={5}
                      value={formData.projectDescription}
                      onChange={(event) => updateField("projectDescription", event.target.value)}
                      placeholder={copy.placeholders.projectDescription}
                      className={`w-full rounded-xl border bg-slate-950/55 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-500 hover:border-white/35 focus:border-cyan-300/55 focus:ring-2 focus:ring-cyan-300/20 ${
                        errors.projectDescription ? "border-rose-300/70" : "border-white/20"
                      }`}
                    />
                    {errors.projectDescription ? (
                      <span className="mt-1 block text-xs text-rose-300">{errors.projectDescription}</span>
                    ) : null}
                  </label>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <WizardTextField
                      id="address"
                      label={copy.fields.address}
                      value={formData.address}
                      onChange={(value) => updateField("address", value)}
                      placeholder={copy.placeholders.address}
                      error={errors.address}
                    />
                  </div>
                  <WizardSelectField
                    id="buildingType"
                    label={copy.fields.buildingType}
                    value={formData.buildingType}
                    onChange={(value) => updateField("buildingType", value)}
                    options={copy.options.buildingType}
                    error={errors.buildingType}
                  />
                  <WizardSelectField
                    id="indoorOutdoor"
                    label={copy.fields.indoorOutdoor}
                    value={formData.indoorOutdoor}
                    onChange={(value) => updateField("indoorOutdoor", value)}
                    options={copy.options.indoorOutdoor}
                    error={errors.indoorOutdoor}
                  />
                  <WizardTextField
                    id="numberOfFloors"
                    label={copy.fields.numberOfFloors}
                    value={formData.numberOfFloors}
                    onChange={(value) => updateField("numberOfFloors", value)}
                    placeholder={copy.placeholders.numberOfFloors}
                    error={errors.numberOfFloors}
                    type="number"
                    min="1"
                  />
                  <WizardTextField
                    id="areaSqm"
                    label={copy.fields.areaSqm}
                    value={formData.areaSqm}
                    onChange={(value) => updateField("areaSqm", value)}
                    placeholder={copy.placeholders.areaSqm}
                    error={errors.areaSqm}
                    type="number"
                    min="1"
                  />
                </div>
              ) : null}

              {step === 4 ? (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {REQUIREMENT_KEYS.map((key) => {
                      const enabled = formData.systemRequirements[key];
                      return (
                        <motion.button
                          key={key}
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setRequirement(key)}
                          className={`rounded-xl border px-4 py-3 text-start text-sm font-semibold transition ${
                            enabled
                              ? "border-cyan-300/55 bg-cyan-400/15 text-cyan-100"
                              : "border-white/20 bg-slate-900/50 text-slate-300 hover:border-white/35 hover:text-slate-100"
                          }`}
                        >
                          {copy.requirements[key]}
                        </motion.button>
                      );
                    })}
                  </div>
                  {errors.systemRequirements ? (
                    <span className="text-xs text-rose-300">{errors.systemRequirements}</span>
                  ) : null}
                </div>
              ) : null}

              {step === 5 ? (
                <div className="grid gap-4 md:grid-cols-3">
                  <UploadCard
                    title={copy.files.images}
                    helper={copy.files.helper}
                    files={formData.uploads.images}
                    onDrop={(event) => setUploads("images", event.dataTransfer.files)}
                    onChange={(event) => setUploads("images", event.target.files)}
                  />
                  <UploadCard
                    title={copy.files.videos}
                    helper={copy.files.helper}
                    files={formData.uploads.videos}
                    onDrop={(event) => setUploads("videos", event.dataTransfer.files)}
                    onChange={(event) => setUploads("videos", event.target.files)}
                  />
                  <UploadCard
                    title={copy.files.pdf}
                    helper={copy.files.helper}
                    files={formData.uploads.pdf}
                    onDrop={(event) => setUploads("pdf", event.dataTransfer.files)}
                    onChange={(event) => setUploads("pdf", event.target.files)}
                  />
                </div>
              ) : null}

              {step === 6 ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-cyan-300/25 bg-cyan-300/5 px-4 py-3">
                    <h4 className="text-sm font-semibold text-cyan-100">{copy.review.title}</h4>
                  </div>

                  <ReviewBlock
                    title={copy.review.customerInfo}
                    rows={[
                      [copy.fields.customerName, formData.customerName],
                      [copy.fields.contactPerson, formData.contactPerson],
                      [copy.fields.companyName, formData.companyName || copy.review.none],
                      [copy.fields.emailAddress, formData.emailAddress],
                      [copy.fields.phoneNumber, formData.phoneNumber],
                    ]}
                  />

                  <ReviewBlock
                    title={copy.review.projectInfo}
                    rows={[
                      [copy.fields.projectName, formData.projectName],
                      [copy.fields.projectType, formData.projectType],
                      [copy.fields.projectDescription, formData.projectDescription],
                    ]}
                  />

                  <ReviewBlock
                    title={copy.review.siteInfo}
                    rows={[
                      [copy.fields.address, formData.address],
                      [copy.fields.buildingType, formData.buildingType],
                      [copy.fields.numberOfFloors, formData.numberOfFloors],
                      [copy.fields.indoorOutdoor, formData.indoorOutdoor],
                      [copy.fields.areaSqm, formData.areaSqm],
                    ]}
                  />

                  <ReviewBlock
                    title={copy.review.requirementsInfo}
                    rows={[[copy.review.requirementsInfo, selectedRequirements.join(", ") || copy.review.none]]}
                  />

                  <ReviewBlock
                    title={copy.review.filesInfo}
                    rows={[
                      [copy.files.images, formData.uploads.images.join(", ") || copy.review.none],
                      [copy.files.videos, formData.uploads.videos.join(", ") || copy.review.none],
                      [copy.files.pdf, formData.uploads.pdf.join(", ") || copy.review.none],
                    ]}
                  />
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <p className="rounded-xl border border-white/15 bg-white/[0.03] px-4 py-3 text-xs text-slate-300">
            {copy.statusDraft}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <motion.button
              type="button"
              onClick={goPrevious}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              disabled={step === 1}
              className="h-11 rounded-xl border border-white/20 px-5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
            >
              {copy.actions.previous}
            </motion.button>

            {step < 6 ? (
              <motion.button
                type="button"
                onClick={goNext}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="h-11 rounded-xl bg-cyan-400/90 px-6 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                {copy.actions.next}
              </motion.button>
            ) : (
              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="h-11 rounded-xl bg-emerald-400/90 px-6 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? copy.actions.creating : copy.actions.create}
              </motion.button>
            )}
          </div>
        </form>
      </Card>
    </motion.div>
  );
}

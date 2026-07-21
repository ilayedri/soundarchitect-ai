"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useI18n } from "@/components/i18n/LocaleProvider";

type UploadKind = "images" | "videos" | "pdf";

type StepId = 1 | 2 | 3 | 4 | 5 | 6;

type WizardData = {
  companyName: string;
  contactPerson: string;
  phoneNumber: string;
  emailAddress: string;
  projectName: string;
  businessType: string;
  projectAddress: string;
  area: string;
  ceilingHeight: string;
  floors: string;
  existingAudioSystem: string;
  requirements: {
    backgroundMusic: string;
    paging: string;
    liveAudio: string;
    zones: string;
    budget: string;
    notes: string;
  };
};

type UploadCardConfig = {
  kind: UploadKind;
  title: string;
  description: string;
  accept: string;
};

type StepConfig = {
  id: StepId;
  title: string;
  subtitle: string;
};

const STEP_CONFIG: StepConfig[] = [
  { id: 1, title: "Customer Information", subtitle: "Define the customer contact profile" },
  { id: 2, title: "Project Information", subtitle: "Capture basic project identity" },
  { id: 3, title: "Building Information", subtitle: "Describe building dimensions and status" },
  { id: 4, title: "Media Upload", subtitle: "Attach visuals and technical documentation" },
  { id: 5, title: "Project Requirements", subtitle: "Set requirements for system planning" },
  { id: 6, title: "Review", subtitle: "Confirm everything before AI analysis" },
];

const UPLOAD_CARDS: UploadCardConfig[] = [
  {
    kind: "images",
    title: "Images",
    description: "JPG, PNG, WEBP",
    accept: "image/*",
  },
  {
    kind: "videos",
    title: "Videos",
    description: "MP4, MOV, WEBM",
    accept: "video/*",
  },
  {
    kind: "pdf",
    title: "PDF Drawings",
    description: "Architectural or technical plans",
    accept: "application/pdf",
  },
];

const YES_NO_OPTIONS = ["Yes", "No"];

type UploadInputCardProps = {
  config: UploadCardConfig;
  files: string[];
  onFileChange: (kind: UploadKind, event: ChangeEvent<HTMLInputElement>) => void;
  onDrop: (kind: UploadKind, event: DragEvent<HTMLLabelElement>) => void;
};

function UploadInputCard({ config, files, onFileChange, onDrop }: UploadInputCardProps) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <label
      htmlFor={`upload-${config.kind}`}
      className={`relative flex min-h-52 flex-col justify-between overflow-hidden rounded-3xl border p-5 transition duration-300 ${
        isDragging
          ? "border-cyan-300/50 bg-cyan-400/10"
          : "border-white/15 bg-slate-900/55 hover:border-white/30 hover:bg-slate-900/70"
      }`}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        onDrop(config.kind, event);
        setIsDragging(false);
      }}
    >
      <input
        id={`upload-${config.kind}`}
        type="file"
        className="absolute inset-0 cursor-pointer opacity-0"
        accept={config.accept}
        multiple
        onChange={(event) => onFileChange(config.kind, event)}
      />

      <div>
        <p className="text-base font-semibold text-slate-100">{config.title}</p>
        <p className="mt-1 text-xs text-slate-400">{config.description}</p>
      </div>

      <div className="rounded-2xl border border-dashed border-white/20 bg-slate-950/65 px-4 py-3">
        <p className="text-sm text-slate-300">Drag & drop files here</p>
        <p className="mt-1 text-xs text-slate-500">or click to browse</p>
      </div>

      <div className="mt-3 min-h-12 space-y-1">
        {files.length === 0 ? (
          <p className="text-xs text-slate-500">No files selected</p>
        ) : (
          files.map((fileName) => (
            <p key={fileName} className="truncate text-xs text-cyan-100">
              {fileName}
            </p>
          ))
        )}
      </div>
    </label>
  );
}

export function NewProjectForm() {
  const { t } = useI18n();
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<StepId>(1);
  const [draftSavedAt, setDraftSavedAt] = useState<string>("");

  const [formData, setFormData] = useState<WizardData>({
    companyName: "",
    contactPerson: "",
    phoneNumber: "",
    emailAddress: "",
    projectName: "",
    businessType: t("newProject.businessTypeOptions.store"),
    projectAddress: "",
    area: "",
    ceilingHeight: "",
    floors: "",
    existingAudioSystem: "No",
    requirements: {
      backgroundMusic: "Yes",
      paging: "Yes",
      liveAudio: "No",
      zones: "",
      budget: "",
      notes: "",
    },
  });

  const [uploads, setUploads] = useState<Record<UploadKind, string[]>>({
    images: [],
    videos: [],
    pdf: [],
  });

  const businessTypeOptions = [
    t("newProject.businessTypeOptions.store"),
    t("newProject.businessTypeOptions.restaurant"),
    t("newProject.businessTypeOptions.mall"),
    t("newProject.businessTypeOptions.office"),
    t("newProject.businessTypeOptions.school"),
    t("newProject.businessTypeOptions.stadium"),
    t("newProject.businessTypeOptions.warehouse"),
    t("newProject.businessTypeOptions.other"),
  ];

  const stepMeta = STEP_CONFIG.find((step) => step.id === currentStep) ?? STEP_CONFIG[0];
  const progressValue = (currentStep / STEP_CONFIG.length) * 100;

  const reviewSections = useMemo(
    () => [
      {
        title: "Customer Information",
        editStep: 1 as StepId,
        rows: [
          ["Company Name", formData.companyName],
          ["Contact Person", formData.contactPerson],
          ["Phone Number", formData.phoneNumber],
          ["Email Address", formData.emailAddress],
        ],
      },
      {
        title: "Project Information",
        editStep: 2 as StepId,
        rows: [
          ["Project Name", formData.projectName],
          ["Business Type", formData.businessType],
          ["Project Address", formData.projectAddress],
        ],
      },
      {
        title: "Building Information",
        editStep: 3 as StepId,
        rows: [
          ["Area (m2)", formData.area],
          ["Ceiling Height", formData.ceilingHeight],
          ["Number of Floors", formData.floors],
          ["Existing Audio System", formData.existingAudioSystem],
        ],
      },
      {
        title: "Media Upload",
        editStep: 4 as StepId,
        rows: [
          ["Images", uploads.images.join(", ")],
          ["Videos", uploads.videos.join(", ")],
          ["PDF Drawings", uploads.pdf.join(", ")],
        ],
      },
      {
        title: "Project Requirements",
        editStep: 5 as StepId,
        rows: [
          ["Background Music", formData.requirements.backgroundMusic],
          ["Paging", formData.requirements.paging],
          ["Live Audio", formData.requirements.liveAudio],
          ["Number of Zones", formData.requirements.zones],
          ["Budget", formData.requirements.budget],
          ["Additional Notes", formData.requirements.notes],
        ],
      },
    ],
    [formData, uploads],
  );

  const updateField = <K extends keyof WizardData>(key: K, value: WizardData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const updateRequirement = (key: keyof WizardData["requirements"], value: string) => {
    setFormData((prev) => ({
      ...prev,
      requirements: {
        ...prev.requirements,
        [key]: value,
      },
    }));
  };

  const goToStep = (step: number) => {
    const boundedStep = Math.max(1, Math.min(STEP_CONFIG.length, step)) as StepId;
    setCurrentStep(boundedStep);
  };

  const handleFileChange = (kind: UploadKind, event: ChangeEvent<HTMLInputElement>) => {
    const names = Array.from(event.target.files ?? []).map((file) => file.name);
    setUploads((prev) => ({ ...prev, [kind]: names }));
  };

  const handleDrop = (kind: UploadKind, event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const names = Array.from(event.dataTransfer.files ?? []).map((file) => file.name);
    setUploads((prev) => ({ ...prev, [kind]: names }));
  };

  const saveDraft = () => {
    const payload = JSON.stringify({ formData, uploads, currentStep });
    window.localStorage.setItem("soundarchitect.newProjectDraft", payload);
    setDraftSavedAt(new Date().toLocaleTimeString());
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (currentStep < 6) {
      goToStep(currentStep + 1);
      return;
    }

    setIsLoading(true);

    window.setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  };

  const renderStep = () => {
    if (currentStep === 1) {
      return (
        <div className="grid gap-6 sm:grid-cols-2">
          <Input id="company-name" label="Company Name" placeholder="Acme Holdings" value={formData.companyName} onChange={(event) => updateField("companyName", event.target.value)} />
          <Input id="contact-person" label="Contact Person" placeholder="John Smith" value={formData.contactPerson} onChange={(event) => updateField("contactPerson", event.target.value)} />
          <Input id="phone-number" label="Phone Number" placeholder="+1 555 0100" value={formData.phoneNumber} onChange={(event) => updateField("phoneNumber", event.target.value)} />
          <Input id="email-address" label="Email Address" type="email" placeholder="contact@company.com" value={formData.emailAddress} onChange={(event) => updateField("emailAddress", event.target.value)} />
        </div>
      );
    }

    if (currentStep === 2) {
      return (
        <div className="grid gap-6 sm:grid-cols-2">
          <Input id="project-name" label="Project Name" placeholder={t("newProject.placeholders.projectName")} value={formData.projectName} onChange={(event) => updateField("projectName", event.target.value)} />
          <Select id="business-type" label="Business Type" options={businessTypeOptions} value={formData.businessType} onChange={(event) => updateField("businessType", event.target.value)} />
          <div className="sm:col-span-2">
            <Input id="project-address" label="Project Address" placeholder="17 King George St, Tel Aviv" value={formData.projectAddress} onChange={(event) => updateField("projectAddress", event.target.value)} />
          </div>
        </div>
      );
    }

    if (currentStep === 3) {
      return (
        <div className="grid gap-6 sm:grid-cols-2">
          <Input id="area" label="Area (m2)" type="number" min="0" placeholder={t("newProject.placeholders.area")} value={formData.area} onChange={(event) => updateField("area", event.target.value)} />
          <Input id="ceiling-height" label="Ceiling Height" type="number" min="0" step="0.1" placeholder={t("newProject.placeholders.ceilingHeight")} value={formData.ceilingHeight} onChange={(event) => updateField("ceilingHeight", event.target.value)} />
          <Input id="floors" label="Number of Floors" type="number" min="1" placeholder="1" value={formData.floors} onChange={(event) => updateField("floors", event.target.value)} />
          <Select id="existing-audio" label="Existing Audio System" options={YES_NO_OPTIONS} value={formData.existingAudioSystem} onChange={(event) => updateField("existingAudioSystem", event.target.value)} />
        </div>
      );
    }

    if (currentStep === 4) {
      return (
        <div className="grid gap-4 lg:grid-cols-3">
          {UPLOAD_CARDS.map((config) => (
            <UploadInputCard key={config.kind} config={config} files={uploads[config.kind]} onFileChange={handleFileChange} onDrop={handleDrop} />
          ))}
        </div>
      );
    }

    if (currentStep === 5) {
      return (
        <div className="grid gap-6 sm:grid-cols-2">
          <Select id="requirement-bgm" label="Background Music" options={YES_NO_OPTIONS} value={formData.requirements.backgroundMusic} onChange={(event) => updateRequirement("backgroundMusic", event.target.value)} />
          <Select id="requirement-paging" label="Paging" options={YES_NO_OPTIONS} value={formData.requirements.paging} onChange={(event) => updateRequirement("paging", event.target.value)} />
          <Select id="requirement-live" label="Live Audio" options={YES_NO_OPTIONS} value={formData.requirements.liveAudio} onChange={(event) => updateRequirement("liveAudio", event.target.value)} />
          <Input id="zones" label="Number of Zones" type="number" min="1" placeholder="6" value={formData.requirements.zones} onChange={(event) => updateRequirement("zones", event.target.value)} />
          <Input id="budget" label="Budget" placeholder={t("newProject.placeholders.budget")} value={formData.requirements.budget} onChange={(event) => updateRequirement("budget", event.target.value)} />

          <label htmlFor="notes" className="sm:col-span-2">
            <span className="mb-2.5 block text-sm font-medium text-slate-300">Additional Notes</span>
            <textarea
              id="notes"
              rows={5}
              value={formData.requirements.notes}
              onChange={(event) => updateRequirement("notes", event.target.value)}
              placeholder="Describe any acoustic limitations, scheduling constraints, or special priorities"
              className="w-full resize-y rounded-2xl border border-white/15 bg-slate-900/70 px-4 py-3 text-base text-slate-100 outline-none transition duration-200 placeholder:text-slate-500 focus:border-cyan-300/45 focus:ring-2 focus:ring-cyan-300/25"
            />
          </label>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {reviewSections.map((section) => (
          <div key={section.title} className="rounded-2xl border border-white/15 bg-slate-900/45 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-100">{section.title}</p>
              <button
                type="button"
                onClick={() => goToStep(section.editStep)}
                className="rounded-xl border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                Edit
              </button>
            </div>

            <div className="space-y-1.5">
              {section.rows.map(([label, value]) => (
                <div key={label} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="text-slate-400">{label}</span>
                  <span className="max-w-[68%] truncate text-slate-100">{value || "-"}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

      <form className="relative space-y-7" onSubmit={onSubmit}>
        <header className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/80">Step {currentStep} of {STEP_CONFIG.length}</p>
              <h3 className="mt-1 text-xl font-semibold text-slate-100 sm:text-2xl">{stepMeta.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{stepMeta.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={saveDraft}
              className="h-10 rounded-xl border border-white/20 px-4 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white"
            >
              Save Draft
            </button>
          </div>

          {draftSavedAt ? <p className="text-xs text-cyan-200/80">Draft saved at {draftSavedAt}</p> : null}

          <div className="rounded-2xl border border-white/15 bg-slate-900/60 p-4">
            <div className="mb-3 h-2 overflow-hidden rounded-full bg-slate-800/85">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-300"
                animate={{ width: `${progressValue}%` }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {STEP_CONFIG.map((step) => {
                const active = step.id === currentStep;
                const complete = step.id < currentStep;

                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => goToStep(step.id)}
                    className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                      active
                        ? "border-cyan-300/50 bg-cyan-300/15 text-cyan-100"
                        : complete
                          ? "border-white/20 bg-white/[0.05] text-slate-100"
                          : "border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200"
                    }`}
                  >
                    {step.id}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => goToStep(currentStep - 1)}
            disabled={currentStep === 1}
            className="h-11 rounded-xl border border-white/20 px-5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
          >
            Previous
          </button>

          {currentStep < 6 ? (
            <button
              type="submit"
              className="h-11 rounded-xl bg-cyan-400/85 px-6 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Next Step
            </button>
          ) : (
            <div className="w-full sm:w-[320px]">
              <Button type="submit" loading={isLoading} loadingLabel={t("newProject.actions.analyzing")} className="group h-14 text-base">
                Start AI Analysis
              </Button>
            </div>
          )}
        </div>
      </form>
    </Card>
  );
}

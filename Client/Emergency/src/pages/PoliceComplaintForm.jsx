import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  BadgeCheck,
  FileImage,
  FileText,
  MapPin,
  Shield,
  Upload,
  UserRound,
  X,
} from "lucide-react";
import ComplaintLocationPicker from "../components/ComplaintLocationPicker";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const PROOF_TYPES = [...IMAGE_TYPES, "application/pdf"];
const IMAGE_LIMIT = 5 * 1024 * 1024;
const PROOF_LIMIT = 10 * 1024 * 1024;

function FieldError({ id, children }) {
  return children ? (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      {children}
    </p>
  ) : null;
}

function ComplaintSuccess({ complaint, onReturn }) {
  const submittedDate = new Date(complaint.submittedAt).toLocaleString("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <section className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="bg-[#FEF2F2] px-6 py-8 text-center sm:px-10">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#DC2626] shadow-sm">
            <BadgeCheck className="h-9 w-9" />
          </div>
          <p className="mb-2 text-sm font-bold uppercase tracking-wide text-[#B91C1C]">Submission received</p>
          <h1 className="text-2xl font-bold text-[#1F2937] sm:text-3xl">Complaint submitted successfully</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#4B5563]">
            Your complaint has been submitted successfully. Please save your complaint reference number for future follow-up.
          </p>
        </div>

        <div className="p-6 sm:p-9">
          <div className="mb-6 rounded-2xl border border-red-100 bg-[#FEF2F2] p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#6B7280]">Complaint reference number</p>
            <p className="mt-1 break-all text-2xl font-extrabold tracking-wide text-[#B91C1C]">{complaint.referenceNumber}</p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs font-semibold uppercase text-[#6B7280]">Complainant</dt><dd className="mt-1 break-words text-sm font-medium text-[#1F2937]">{complaint.complainantName}</dd></div>
            <div><dt className="text-xs font-semibold uppercase text-[#6B7280]">Selected police station</dt><dd className="mt-1 break-words text-sm font-medium text-[#1F2937]">{complaint.policeStation}</dd></div>
            <div><dt className="text-xs font-semibold uppercase text-[#6B7280]">Incident location</dt><dd className="mt-1 break-words text-sm font-medium text-[#1F2937]">{complaint.incidentLocation}</dd><dd className="mt-1 text-xs text-[#6B7280]">{complaint.latitude}, {complaint.longitude}</dd></div>
            <div><dt className="text-xs font-semibold uppercase text-[#6B7280]">Submitted</dt><dd className="mt-1 text-sm font-medium text-[#1F2937]">{submittedDate}</dd></div>
            <div><dt className="text-xs font-semibold uppercase text-[#6B7280]">Current status</dt><dd className="mt-1 inline-flex rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800">{complaint.status}</dd></div>
          </dl>
          <p className="mt-6 rounded-xl border border-[#E5E7EB] px-4 py-3 text-xs leading-5 text-[#6B7280]">
            This is a submission to the Ahilyanagar Smart City Portal. It is not an official registration with Maharashtra Police or a government police system.
          </p>
          <button type="button" onClick={onReturn} className="emergency-btn-primary mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm">
            Return to Police Stations
          </button>
        </div>
      </section>
    </main>
  );
}

function EvidenceUpload({ id, label, file, accept, onChange, onRemove, error, imagePreview }) {
  const inputId = `${id}-input`;
  return (
    <div>
      <span className="mb-2 block text-sm font-semibold text-[#1F2937]">{label} <span className="font-normal text-[#6B7280]">(optional)</span></span>
      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3">
          {imagePreview ? (
            <img src={imagePreview} alt="Selected complaint evidence preview" className="h-16 w-16 rounded-lg object-cover" />
          ) : (
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]"><FileText className="h-6 w-6" /></span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block break-all text-sm font-medium text-[#1F2937]">{file.name}</span>
            <span className="text-xs text-[#6B7280]">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
          </span>
          <label htmlFor={inputId} className="cursor-pointer rounded-lg px-2 py-2 text-xs font-semibold text-[#B91C1C] hover:bg-[#FEF2F2]">Change</label>
          <button type="button" onClick={onRemove} aria-label={`Remove ${label}`} className="emergency-icon-action text-[#6B7280]"><X className="h-4 w-4" /></button>
        </div>
      ) : (
        <label htmlFor={inputId} className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E5E7EB] bg-white px-4 py-5 text-center transition hover:border-[#DC2626] hover:bg-[#FEF2F2]">
          <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
            {id === "complaint-image" ? <FileImage className="h-5 w-5" /> : <Upload className="h-5 w-5" />}
          </span>
          <span className="text-sm font-semibold text-[#1F2937]">Click to upload or change file</span>
          <span className="mt-1 text-xs text-[#6B7280]">{id === "complaint-image" ? "JPG, JPEG, PNG or WEBP · max 5 MB" : "JPG, JPEG, PNG, WEBP or PDF · max 10 MB"}</span>
        </label>
      )}
      <input id={inputId} type="file" accept={accept} className="sr-only" onChange={onChange} />
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

export default function PoliceComplaintForm({ station, onBack, onSuccess }) {
  const [values, setValues] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    aadhaarNumber: "",
    title: "",
    description: "",
    witnessName: "",
  });
  const [location, setLocation] = useState(null);
  const [image, setImage] = useState(null);
  const [proof, setProof] = useState(null);
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState("");
  const imagePreviewUrlRef = useRef("");
  const [mapOpen, setMapOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    return () => {
      if (imagePreviewUrlRef.current) URL.revokeObjectURL(imagePreviewUrlRef.current);
    };
  }, []);

  const setField = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const chooseFile = (type) => (event) => {
    const file = event.target.files?.[0] || null;
    event.target.value = "";
    if (!file) return;

    const isImage = type === "image";
    const allowedTypes = isImage ? IMAGE_TYPES : PROOF_TYPES;
    const maxSize = isImage ? IMAGE_LIMIT : PROOF_LIMIT;
    const key = isImage ? "image" : "proof";
    if (!allowedTypes.includes(file.type)) {
      setErrors((current) => ({ ...current, [key]: isImage ? "Choose a JPG, JPEG, PNG or WEBP image." : "Choose a JPG, JPEG, PNG, WEBP image or PDF." }));
      return;
    }
    if (file.size > maxSize) {
      setErrors((current) => ({ ...current, [key]: `File must be no larger than ${isImage ? "5" : "10"} MB.` }));
      return;
    }
    setErrors((current) => ({ ...current, [key]: "" }));
    if (isImage) {
      if (imagePreviewUrlRef.current) URL.revokeObjectURL(imagePreviewUrlRef.current);
      imagePreviewUrlRef.current = URL.createObjectURL(file);
      setImagePreview(imagePreviewUrlRef.current);
      setImage(file);
    } else setProof(file);
  };

  const removeImage = () => {
    if (imagePreviewUrlRef.current) URL.revokeObjectURL(imagePreviewUrlRef.current);
    imagePreviewUrlRef.current = "";
    setImagePreview("");
    setImage(null);
    setErrors((current) => ({ ...current, image: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!values.fullName.trim()) nextErrors.fullName = "Enter your full name.";
    if (!/^\d{10}$/.test(values.mobileNumber.trim())) nextErrors.mobileNumber = "Enter a valid 10-digit mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (values.aadhaarNumber.trim() && !/^\d{12}$/.test(values.aadhaarNumber.trim())) nextErrors.aadhaarNumber = "Enter a valid 12-digit Aadhaar number.";
    if (!values.title.trim()) nextErrors.title = "Enter a complaint title.";
    if (!location) nextErrors.location = "Select the incident location on the map.";
    if (image && (!IMAGE_TYPES.includes(image.type) || image.size > IMAGE_LIMIT)) nextErrors.image = "Choose a supported image no larger than 5 MB.";
    if (proof && (!PROOF_TYPES.includes(proof.type) || proof.size > PROOF_LIMIT)) nextErrors.proof = "Choose supported evidence no larger than 10 MB.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submitComplaint = async (event) => {
    event.preventDefault();
    if (submitting || !validate()) return;

    setSubmitting(true);
    setSubmitError("");
    const formData = new FormData();
    formData.set("stationId", station.id);
    formData.set("fullName", values.fullName.trim());
    formData.set("mobileNumber", values.mobileNumber.trim());
    formData.set("email", values.email.trim());
    if (values.aadhaarNumber.trim()) formData.set("aadhaarNumber", values.aadhaarNumber.trim());
    formData.set("title", values.title.trim());
    formData.set("description", values.description.trim());
    formData.set("witnessName", values.witnessName.trim());
    formData.set("latitude", String(location.latitude));
    formData.set("longitude", String(location.longitude));
    formData.set("incidentAddress", location.address || "");
    if (image) formData.set("complaintImage", image);
    if (proof) formData.set("supportingProof", proof);

    try {
      const response = await fetch("/api/police-complaints", {
        method: "POST",
        body: formData,
        credentials: "same-origin",
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (result.errors) setErrors((current) => ({ ...current, ...result.errors }));
        throw new Error(result.message || "The complaint could not be submitted. Please review the form and try again.");
      }
      if (!result.referenceNumber || !result.submittedAt) {
        throw new Error("The server response did not confirm a saved complaint. Please contact portal support before retrying.");
      }
      onSuccess(result);
    } catch (error) {
      setSubmitError(error.message || "Unable to contact the complaint service. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field) => `mt-1.5 w-full rounded-xl border ${errors[field] ? "border-red-400" : "border-[#E5E7EB]"} bg-white px-3.5 py-3 text-sm text-[#1F2937] outline-none transition placeholder:text-gray-400 focus:border-[#DC2626] focus:ring-2 focus:ring-red-100`;
  const fieldProps = (field) => ({
    id: field,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-7 sm:px-6 lg:py-10">
        <button type="button" onClick={onBack} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#B91C1C] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Police Stations
        </button>
        <div className="mb-6 rounded-2xl border border-red-100 bg-[#FEF2F2] p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#DC2626]"><Shield className="h-5 w-5" /></span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#B91C1C]">Smart City Portal submission</p>
              <h1 className="mt-1 text-xl font-bold text-[#1F2937] sm:text-2xl">Online Police Complaint</h1>
              <p className="mt-1 text-sm leading-5 text-[#6B7280]">This form submits a complaint to the Ahilyanagar Smart City Portal. It does not register a complaint with Maharashtra Police or a government police system.</p>
            </div>
          </div>
        </div>

        <form onSubmit={submitComplaint} noValidate className="space-y-5">
          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]"><UserRound className="h-5 w-5" /></span>
              <div><h2 className="font-bold text-[#1F2937]">Complainant information</h2><p className="text-xs text-[#6B7280]">Fields marked required are needed to submit.</p></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="text-sm font-semibold text-[#1F2937]">Full Name <span className="text-[#B91C1C]">*</span></label>
                <input {...fieldProps("fullName")} value={values.fullName} onChange={setField("fullName")} placeholder="Enter your full name" maxLength="120" autoComplete="name" className={inputClass("fullName")} />
                <FieldError id="fullName-error">{errors.fullName}</FieldError>
              </div>
              <div>
                <label htmlFor="mobileNumber" className="text-sm font-semibold text-[#1F2937]">Mobile Number <span className="text-[#B91C1C]">*</span></label>
                <input {...fieldProps("mobileNumber")} value={values.mobileNumber} onChange={setField("mobileNumber")} placeholder="Enter your 10-digit mobile number" inputMode="numeric" maxLength="10" autoComplete="tel-national" className={inputClass("mobileNumber")} />
                <FieldError id="mobileNumber-error">{errors.mobileNumber}</FieldError>
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-semibold text-[#1F2937]">Email ID <span className="text-[#B91C1C]">*</span></label>
                <input {...fieldProps("email")} value={values.email} onChange={setField("email")} placeholder="Enter your email address" type="email" maxLength="254" autoComplete="email" className={inputClass("email")} />
                <FieldError id="email-error">{errors.email}</FieldError>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="aadhaarNumber" className="text-sm font-semibold text-[#1F2937]">Aadhaar Number <span className="font-normal text-[#6B7280]">(optional)</span></label>
                <input {...fieldProps("aadhaarNumber")} value={values.aadhaarNumber} onChange={setField("aadhaarNumber")} placeholder="Enter your 12-digit Aadhaar number" inputMode="numeric" maxLength="12" autoComplete="off" className={inputClass("aadhaarNumber")} />
                <p className="mt-1 text-xs text-[#6B7280]">If provided, this number is encrypted before it is stored and is not included in the submission confirmation.</p>
                <FieldError id="aadhaarNumber-error">{errors.aadhaarNumber}</FieldError>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]"><MapPin className="h-5 w-5" /></span>
              <div><h2 className="font-bold text-[#1F2937]">Complaint information</h2><p className="text-xs text-[#6B7280]">Select where the incident occurred, not the station address.</p></div>
            </div>
            <div className="mb-4">
              <label className="text-sm font-semibold text-[#1F2937]">Selected Police Station</label>
              <div className="mt-1.5 rounded-xl border border-[#E5E7EB] bg-gray-50 px-3.5 py-3 text-sm font-medium text-[#1F2937]">{station.name}</div>
            </div>
            <div className="mb-4">
              <label htmlFor="title" className="text-sm font-semibold text-[#1F2937]">Complaint Title <span className="text-[#B91C1C]">*</span></label>
              <input {...fieldProps("title")} value={values.title} onChange={setField("title")} placeholder="Enter the subject/title of your complaint" maxLength="160" className={inputClass("title")} />
              <FieldError id="title-error">{errors.title}</FieldError>
            </div>
            <div className="mb-4">
              <span className="text-sm font-semibold text-[#1F2937]">Incident Location <span className="text-[#B91C1C]">*</span></span>
              <div className={`mt-1.5 rounded-xl border p-3.5 ${errors.location ? "border-red-300 bg-red-50" : "border-[#E5E7EB] bg-gray-50"}`}>
                {location ? (
                  <p className="break-words text-sm font-medium text-[#1F2937]">
                    {location.address || "Selected map coordinates"}
                    <span className="mt-1 block text-xs font-normal text-[#6B7280]">{location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}</span>
                  </p>
                ) : <p className="text-sm text-[#6B7280]">No incident location selected yet.</p>}
                <button type="button" onClick={() => setMapOpen(true)} className="emergency-btn-secondary mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm">
                  <MapPin className="h-4 w-4" /> {location ? "Change Incident Location on Map" : "Select Incident Location on Map"}
                </button>
              </div>
              <FieldError id="location-error">{errors.location}</FieldError>
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="text-sm font-semibold text-[#1F2937]">Complaint Description <span className="font-normal text-[#6B7280]">(optional)</span></label>
              <textarea {...fieldProps("description")} value={values.description} onChange={setField("description")} placeholder="Describe the incident in detail" maxLength="5000" rows="5" className={inputClass("description")} />
            </div>
            <div>
              <label htmlFor="witnessName" className="text-sm font-semibold text-[#1F2937]">Witness Name <span className="font-normal text-[#6B7280]">(optional)</span></label>
              <input {...fieldProps("witnessName")} value={values.witnessName} onChange={setField("witnessName")} placeholder="Enter witness name, if available" maxLength="120" className={inputClass("witnessName")} />
            </div>
          </section>

          <section className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]"><Upload className="h-5 w-5" /></span>
              <div><h2 className="font-bold text-[#1F2937]">Complaint evidence</h2><p className="text-xs text-[#6B7280]">All uploads are optional and stored privately.</p></div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <EvidenceUpload id="complaint-image" label="Complaint Image" file={image} accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" onChange={chooseFile("image")} onRemove={removeImage} error={errors.image} imagePreview={imagePreview} />
              <EvidenceUpload id="supporting-proof" label="Incident Proof / Supporting Document" file={proof} accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf" onChange={chooseFile("proof")} onRemove={() => { setProof(null); setErrors((current) => ({ ...current, proof: "" })); }} error={errors.proof} />
            </div>
          </section>

          {submitError && <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-[#B91C1C]"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{submitError}</p>}
          <button type="submit" disabled={submitting} className="emergency-btn-primary inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl px-5 text-base disabled:cursor-wait disabled:opacity-70">
            {submitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Submitting…</> : "Submit Complaint"}
          </button>
        </form>
      </main>
      {mapOpen && <ComplaintLocationPicker initialLocation={location} onClose={() => setMapOpen(false)} onSave={(newLocation) => { setLocation(newLocation); setErrors((current) => ({ ...current, location: "" })); setMapOpen(false); }} />}
    </>
  );
}

export { ComplaintSuccess };

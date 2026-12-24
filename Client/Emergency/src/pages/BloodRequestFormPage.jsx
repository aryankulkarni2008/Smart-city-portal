import React, { useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Clock,
  Droplets,
  FileText,
  HeartHandshake,
  Info,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Stethoscope,
  Trash2,
  Upload,
  UserCheck,
} from "lucide-react";
import BloodGroupDropdown from "../components/BloodGroupDropdown";
import { ENRICHED_BLOOD_BANKS, findBloodBankById } from "../data/bloodBankData";
import {
  BLOOD_REQUEST_STATUSES,
  calculateBloodCharges,
  DEFAULT_DEMO_CHARGES,
  formatFileSize,
  generateUniqueBloodRequestId,
  getBloodRequestById,
  getEmergencyBasePath,
  getPrivatePrescription,
  isValidEmail,
  isValidOptionalPhone,
  isValidPhone,
  loadCustomBloodBanks,
  readFileAsDataUrl,
  RELATIONSHIP_OPTIONS,
  removePrivatePrescription,
  saveBloodRequest,
  savePrivatePrescription,
  UNIT_VOLUME_ML,
  validatePrescriptionFile,
} from "../utils/bloodRequestHelpers";

export default function BloodRequestFormPage() {
  const { bloodBankId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = getEmergencyBasePath(location.pathname);
  const fileInputRef = useRef(null);

  const existingRequestId = location.state?.editRequestId || "";
  const existingRequest = useMemo(
    () => (existingRequestId ? getBloodRequestById(existingRequestId) : null),
    [existingRequestId]
  );

  const selectedBank = useMemo(() => {
    if (location.state?.bloodBank) return location.state.bloodBank;
    const custom = loadCustomBloodBanks();
    const resolvedId = bloodBankId ? decodeURIComponent(bloodBankId) : existingRequest?.bloodBankId;
    return findBloodBankById(resolvedId, custom) || ENRICHED_BLOOD_BANKS[0];
  }, [bloodBankId, existingRequest, location.state]);

  const [draftSessionKey] = useState(
    () => existingRequest?.prescriptionKey || `rx_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  );

  const [form, setForm] = useState(() => ({
    patientName: existingRequest?.patientName || "",
    patientAge: existingRequest?.patientAge || "",
    bloodGroup: existingRequest?.bloodGroup || "",
    patientPhone: existingRequest?.patientPhone || "",
    patientEmail: existingRequest?.patientEmail || "",
    receiverName: existingRequest?.receiverName || "",
    relationship: existingRequest?.relationship || "",
    customRelationship: existingRequest?.customRelationship || "",
    reasonForBlood: existingRequest?.reasonForBlood || "",
    referenceDoctorName: existingRequest?.referenceDoctorName || "",
    doctorContact: existingRequest?.doctorContact || "",
    hospitalName: existingRequest?.hospitalName || "",
    additionalMedicalInfo: existingRequest?.additionalMedicalInfo || "",
  }));

  const [units, setUnits] = useState(() => existingRequest?.units || 1);
  const [medicalQtyConfirmed, setMedicalQtyConfirmed] = useState(
    () => (existingRequest?.units || 1) > 1
  );

  const [chargeConfig, setChargeConfig] = useState(() => ({
    processingChargePerUnit:
      existingRequest?.chargeConfig?.processingChargePerUnit ??
      DEFAULT_DEMO_CHARGES.processingChargePerUnit,
    testingChargePerUnit:
      existingRequest?.chargeConfig?.testingChargePerUnit ??
      DEFAULT_DEMO_CHARGES.testingChargePerUnit,
    serviceChargeFlat:
      existingRequest?.chargeConfig?.serviceChargeFlat ??
      DEFAULT_DEMO_CHARGES.serviceChargeFlat,
    taxEnabled: existingRequest?.chargeConfig?.taxEnabled ?? DEFAULT_DEMO_CHARGES.taxEnabled,
    taxPercent: existingRequest?.chargeConfig?.taxPercent ?? DEFAULT_DEMO_CHARGES.taxPercent,
  }));
  const [showChargeSettings, setShowChargeSettings] = useState(false);

  const [prescription, setPrescription] = useState(() => {
    const stored = getPrivatePrescription(draftSessionKey);
    if (stored) return stored;
    if (existingRequest?.prescriptionUploaded) {
      return {
        fileName: existingRequest.prescriptionMeta?.fileName || "Uploaded Prescription",
        fileSize: existingRequest.prescriptionMeta?.fileSize || 0,
        isImage: Boolean(existingRequest.prescriptionMeta?.isImage),
        dataUrl: "",
      };
    }
    return null;
  });
  const [prescriptionError, setPrescriptionError] = useState("");
  const [errors, setErrors] = useState({});

  const charges = useMemo(
    () => calculateBloodCharges(units, chargeConfig),
    [units, chargeConfig]
  );

  const canModifyQuantity =
    Boolean(selectedBank?.supportsMultiUnit) && (selectedBank?.maxUnits || 1) > 1;

  const handleField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFileSelected = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validatePrescriptionFile(file);
    if (!validation.valid) {
      setPrescriptionError(validation.error);
      e.target.value = "";
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      const payload = {
        fileName: file.name,
        fileSize: file.size,
        fileType: file.type || validation.extension,
        isImage: validation.isImage,
        dataUrl,
      };
      savePrivatePrescription(draftSessionKey, payload);
      setPrescription(payload);
      setPrescriptionError("");
      setErrors((prev) => ({ ...prev, prescription: undefined }));
    } catch {
      setPrescriptionError("Unable to read the selected file. Please try another file.");
    }
  };

  const handleRemovePrescription = () => {
    removePrivatePrescription(draftSessionKey);
    setPrescription(null);
    setPrescriptionError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleMedicalQtyToggle = (checked) => {
    setMedicalQtyConfirmed(checked);
    if (!checked) {
      setUnits(1);
    }
  };

  const validateForm = () => {
    const errs = {};

    if (!form.patientName.trim() || form.patientName.trim().length < 2) {
      errs.patientName = "Patient full name is required (at least 2 characters).";
    }
    const ageNum = Number(form.patientAge);
    if (!form.patientAge || !Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
      errs.patientAge = "Enter a valid patient age between 1 and 120.";
    }
    if (!form.bloodGroup) {
      errs.bloodGroup = "Please select one required blood group.";
    }
    if (!isValidPhone(form.patientPhone)) {
      errs.patientPhone = "Enter a valid 10-digit Indian mobile number (starting 6–9).";
    }
    if (!isValidEmail(form.patientEmail)) {
      errs.patientEmail = "Enter a valid email address.";
    }

    if (!form.receiverName.trim() || form.receiverName.trim().length < 2) {
      errs.receiverName = "Receiver full name is required.";
    }
    if (!form.relationship) {
      errs.relationship = "Please select relationship to patient.";
    } else if (form.relationship === "Other" && !form.customRelationship.trim()) {
      errs.customRelationship = "Please specify the relationship to the patient.";
    }

    if (!form.reasonForBlood.trim() || form.reasonForBlood.trim().length < 3) {
      errs.reasonForBlood = "Please enter the medical reason for blood requirement.";
    }
    if (!form.referenceDoctorName.trim() || form.referenceDoctorName.trim().length < 2) {
      errs.referenceDoctorName = "Reference doctor name is required.";
    }
    if (!isValidOptionalPhone(form.doctorContact)) {
      errs.doctorContact = "Enter a valid 10–12 digit contact number or leave blank.";
    }
    if (!form.hospitalName.trim() || form.hospitalName.trim().length < 2) {
      errs.hospitalName = "Hospital or clinic name is required.";
    }

    if (!prescription) {
      errs.prescription =
        "Please upload a valid doctor's prescription (JPG, JPEG, PNG, or PDF).";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const now = new Date();
    const requestId = existingRequest?.requestId || generateUniqueBloodRequestId();
    const submissionDateLabel = now.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const record = {
      requestId,
      bloodBankId: selectedBank.id,
      bloodBankName: selectedBank.name,
      bloodBankAddress: selectedBank.address,
      bloodBankPhone: selectedBank.displayPhone,
      bloodBankEmail: selectedBank.email,
      bloodBankHours: selectedBank.operatingHours,
      bloodBankHasInventoryData: Boolean(selectedBank.hasInventoryData),
      patientName: form.patientName.trim(),
      patientAge: Number(form.patientAge),
      bloodGroup: form.bloodGroup,
      patientPhone: form.patientPhone.replace(/\D/g, ""),
      patientEmail: form.patientEmail.trim(),
      receiverName: form.receiverName.trim(),
      relationship: form.relationship,
      customRelationship:
        form.relationship === "Other" ? form.customRelationship.trim() : "",
      reasonForBlood: form.reasonForBlood.trim(),
      referenceDoctorName: form.referenceDoctorName.trim(),
      doctorContact: form.doctorContact.trim(),
      hospitalName: form.hospitalName.trim(),
      additionalMedicalInfo: form.additionalMedicalInfo.trim(),
      prescriptionUploaded: Boolean(prescription),
      prescriptionKey: draftSessionKey,
      prescriptionMeta: prescription
        ? {
            fileName: prescription.fileName,
            fileSize: prescription.fileSize,
            isImage: prescription.isImage,
          }
        : null,
      units: charges.units,
      quantityMl: charges.quantityMl,
      chargeConfig,
      charges,
      requestStatus: BLOOD_REQUEST_STATUSES.SUBMITTED,
      paymentStatus: "Pending",
      submissionDateLabel,
      createdAt: existingRequest?.createdAt || now.toISOString(),
    };

    saveBloodRequest(record);
    navigate(`${basePath}/blood-banks/summary/${encodeURIComponent(requestId)}`, {
      state: { requestRecord: record },
    });
  };

  const selectedGroupListedInDemo =
    selectedBank.hasInventoryData &&
    form.bloodGroup &&
    selectedBank.availableBloodGroups?.includes(form.bloodGroup);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        type="button"
        onClick={() => navigate(`${basePath}/blood-banks`)}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-[#1F2937] bg-white border border-[#E5E7EB] hover:border-[#DC2626] hover:bg-[#FEF2F2] transition-colors mb-5 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
        <span>Back to Blood Bank Services</span>
      </button>

      {/* Top Selected Blood Bank Header */}
      <section className="rounded-2xl bg-[#DC2626] text-white p-5 sm:p-6 shadow-sm mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="px-3 py-0.5 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider">
            Blood Bank Services • Apply for Blood
          </span>
          <span className="text-xs font-semibold text-white/90">
            College Project Demo Requisition
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold">{selectedBank.name}</h1>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs sm:text-sm text-white/95">
          <p className="flex items-start gap-2 md:col-span-2">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{selectedBank.address}</span>
          </p>
          <div className="space-y-1">
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{selectedBank.displayPhone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{selectedBank.email}</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{selectedBank.operatingHours}</span>
            </p>
          </div>
        </div>
      </section>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* A. PATIENT INFORMATION */}
        <section className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#E5E7EB]">
            <UserCheck className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#1F2937]">
              A. Patient Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="patient-full-name"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Patient Full Name *
              </label>
              <input
                id="patient-full-name"
                type="text"
                value={form.patientName}
                onChange={(e) => handleField("patientName", e.target.value)}
                placeholder="e.g., Rohan Suresh Deshmukh"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.patientName && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="patient-age"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Patient Age (Years) *
              </label>
              <input
                id="patient-age"
                type="number"
                min={1}
                max={120}
                value={form.patientAge}
                onChange={(e) => handleField("patientAge", e.target.value)}
                placeholder="e.g., 34"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.patientAge && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientAge}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="blood-group-dropdown"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Required Blood Group (Select One) *
              </label>
              <BloodGroupDropdown
                id="blood-group-dropdown"
                value={form.bloodGroup}
                onChange={(val) => handleField("bloodGroup", val)}
                error={errors.bloodGroup}
              />
              {errors.bloodGroup && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.bloodGroup}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="patient-phone"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Phone Number *
              </label>
              <input
                id="patient-phone"
                type="tel"
                maxLength={10}
                value={form.patientPhone}
                onChange={(e) =>
                  handleField("patientPhone", e.target.value.replace(/\D/g, ""))
                }
                placeholder="10-digit mobile (e.g., 9822012345)"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.patientPhone && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientPhone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="patient-email"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Email ID *
              </label>
              <input
                id="patient-email"
                type="email"
                value={form.patientEmail}
                onChange={(e) => handleField("patientEmail", e.target.value)}
                placeholder="e.g., rohan.deshmukh@example.com"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.patientEmail && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.patientEmail}</p>
              )}
            </div>
          </div>
        </section>

        {/* B. RECEIVER INFORMATION */}
        <section className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#E5E7EB]">
            <HeartHandshake className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#1F2937]">
              B. Receiver Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="receiver-full-name"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Receiver Full Name *
              </label>
              <input
                id="receiver-full-name"
                type="text"
                value={form.receiverName}
                onChange={(e) => handleField("receiverName", e.target.value)}
                placeholder="Person collecting / coordinating request"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.receiverName && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.receiverName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="receiver-relationship"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Relationship to Patient *
              </label>
              <select
                id="receiver-relationship"
                value={form.relationship}
                onChange={(e) => handleField("relationship", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E5E7EB] rounded-xl"
              >
                <option value="">Select Relationship</option>
                {RELATIONSHIP_OPTIONS.map((rel) => (
                  <option key={rel} value={rel}>
                    {rel}
                  </option>
                ))}
              </select>
              {errors.relationship && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.relationship}</p>
              )}
            </div>

            {form.relationship === "Other" && (
              <div className="sm:col-span-2">
                <label
                  htmlFor="custom-relationship"
                  className="block text-xs font-semibold text-[#1F2937] mb-1"
                >
                  Specify Relationship to Patient *
                </label>
                <input
                  id="custom-relationship"
                  type="text"
                  value={form.customRelationship}
                  onChange={(e) => handleField("customRelationship", e.target.value)}
                  placeholder="e.g., Neighbor, Colleague, Cousin, Guardian"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
                />
                {errors.customRelationship && (
                  <p className="text-xs text-[#DC2626] mt-1">{errors.customRelationship}</p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* C. MEDICAL INFORMATION */}
        <section className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-[#E5E7EB]">
            <Stethoscope className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#1F2937]">
              C. Medical Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="reason-for-blood"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Reason for Blood Requirement *
              </label>
              <input
                id="reason-for-blood"
                type="text"
                value={form.reasonForBlood}
                onChange={(e) => handleField("reasonForBlood", e.target.value)}
                placeholder="e.g., Emergency surgery, severe anemia, trauma care, maternity"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.reasonForBlood && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.reasonForBlood}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reference-doctor-name"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Reference Doctor Name *
              </label>
              <input
                id="reference-doctor-name"
                type="text"
                value={form.referenceDoctorName}
                onChange={(e) => handleField("referenceDoctorName", e.target.value)}
                placeholder="e.g., Dr. Arvind Kulkarni"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.referenceDoctorName && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.referenceDoctorName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="doctor-contact"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Doctor's Contact Number (Optional)
              </label>
              <input
                id="doctor-contact"
                type="tel"
                value={form.doctorContact}
                onChange={(e) =>
                  handleField("doctorContact", e.target.value.replace(/[^\d+\-\s]/g, ""))
                }
                placeholder="e.g., 9822098765"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.doctorContact && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.doctorContact}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="hospital-clinic-name"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Hospital / Clinic Name *
              </label>
              <input
                id="hospital-clinic-name"
                type="text"
                value={form.hospitalName}
                onChange={(e) => handleField("hospitalName", e.target.value)}
                placeholder="e.g., Civil Hospital / Anandrishiji Hospital, Ahilyanagar"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
              {errors.hospitalName && (
                <p className="text-xs text-[#DC2626] mt-1">{errors.hospitalName}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="additional-medical-info"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Additional Medical Information (Optional)
              </label>
              <textarea
                id="additional-medical-info"
                rows={3}
                value={form.additionalMedicalInfo}
                onChange={(e) => handleField("additionalMedicalInfo", e.target.value)}
                placeholder="Ward / ICU bed details, component requirement notes, or medical allergies..."
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E7EB] rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* D. UPLOAD DOCTOR'S PRESCRIPTION */}
        <section className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#1F2937]">
                Upload Doctor's Prescription *
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
              <Lock className="w-3 h-3" aria-hidden="true" />
              Private & Not Public
            </span>
          </div>

          <p className="text-xs text-[#6B7280] leading-relaxed">
            A valid prescription or medical requisition documentation from a registered medical practitioner may be required by the selected blood bank. Accepted formats: <strong>JPG, JPEG, PNG, PDF</strong> (Max size: 5 MB). Uploaded prescriptions are stored privately for requisition verification and are never displayed publicly.
          </p>

          <input
            ref={fileInputRef}
            id="doctor-prescription-input"
            type="file"
            accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
            onChange={handleFileSelected}
            className="hidden"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              style={{ color: "#FFFFFF" }}
              className="blood-btn-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>{prescription ? "Replace Prescription" : "Upload Prescription"}</span>
            </button>

            {prescription && (
              <button
                type="button"
                onClick={handleRemovePrescription}
                className="blood-btn-secondary inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Remove File</span>
              </button>
            )}
          </div>

          {(prescriptionError || errors.prescription) && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-[#FEF2F2] border border-[#DC2626]/30 text-xs text-[#B91C1C] font-medium flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{prescriptionError || errors.prescription}</span>
            </div>
          )}

          {prescription && (
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/40 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                  <span className="font-bold text-[#1F2937] break-all">
                    {prescription.fileName}
                  </span>
                </div>
                {prescription.fileSize > 0 && (
                  <span className="text-[#6B7280] font-medium">
                    {formatFileSize(prescription.fileSize)}
                  </span>
                )}
              </div>

              {prescription.isImage && prescription.dataUrl ? (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#6B7280]">
                    Private Prescription Preview (visible only during this request):
                  </p>
                  <img
                    src={prescription.dataUrl}
                    alt="Doctor prescription preview"
                    className="max-h-56 rounded-lg border border-[#E5E7EB] bg-white object-contain p-1"
                  />
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#E5E7EB] text-xs text-[#1F2937]">
                  <FileText className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                  <span>
                    {prescription.isImage
                      ? "Prescription image attached privately."
                      : "PDF Prescription attached securely."}
                  </span>
                </div>
              )}
            </div>
          )}
        </section>

        {/* SECTION 3: BLOOD REQUIREMENT & CHARGES */}
        <section className="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#DC2626]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#1F2937]">
                Blood Requirement &amp; Charges
              </h2>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FEF2F2] text-[#B91C1C]">
              Illustrative Demo Charges
            </span>
          </div>

          {/* Requirement Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/50 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                Required Blood Group
              </p>
              <p className="text-lg font-extrabold text-[#DC2626] mt-0.5">
                {form.bloodGroup || "Not selected"}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/50 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                Required Quantity
              </p>
              <p className="text-lg font-extrabold text-[#1F2937] mt-0.5">
                {charges.quantityMl} ml
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/50 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                Number of Units
              </p>
              <p className="text-lg font-extrabold text-[#1F2937] mt-0.5">
                {charges.units} Unit{charges.units > 1 ? "s" : ""} (400 ml/unit)
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FEF2F2]/50 p-3.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#6B7280]">
                Selected Blood Bank
              </p>
              <p className="text-xs font-bold text-[#1F2937] mt-1 leading-snug">
                {selectedBank.name}
              </p>
            </div>
          </div>

          {/* Inventory & Availability Reality Notice */}
          <div className="rounded-xl border border-[#E5E7EB] bg-gray-50 p-3.5 text-xs text-[#1F2937] space-y-1.5">
            {selectedBank.hasInventoryData ? (
              <>
                <p className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Demo Inventory Notice:</strong>{" "}
                    {form.bloodGroup ? (
                      selectedGroupListedInDemo ? (
                        <>
                          <strong>{form.bloodGroup}</strong> appears in this centre&apos;s illustrative demo list (
                          {selectedBank.availableBloodGroups.join(", ")}). Live availability and cross-matching must still be confirmed by the selected blood bank.
                        </>
                      ) : (
                        <>
                          <strong>{form.bloodGroup}</strong> is not listed in the illustrative demo preview (
                          {selectedBank.availableBloodGroups.join(", ")}). Availability will be confirmed directly by the selected blood bank.
                        </>
                      )
                    ) : (
                      <>
                        Illustrative demo groups ({selectedBank.availableBloodGroups.join(", ")}). Availability will be confirmed by the selected blood bank.
                      </>
                    )}
                  </span>
                </p>
              </>
            ) : (
              <p className="flex items-start gap-2">
                <Info className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Availability Notice:</strong> Availability will be confirmed by the selected blood bank.
                </span>
              </p>
            )}
          </div>

          {/* Controlled Quantity Adjustment */}
          <div className="rounded-xl border border-[#E5E7EB] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-[#1F2937]">
                  Blood Quantity (Default: {UNIT_VOLUME_ML} ml / 1 Unit)
                </p>
                <p className="text-xs text-[#6B7280]">
                  {canModifyQuantity
                    ? `This blood bank supports multi-unit demo requests up to ${selectedBank.maxUnits} units (${selectedBank.maxUnits * UNIT_VOLUME_ML} ml) when medically prescribed.`
                    : "Standard request is fixed at 400 ml (1 Unit). Additional units require direct verification with the selected blood bank."}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="units-selector"
                  className="text-xs font-semibold text-[#1F2937]"
                >
                  Units:
                </label>
                <select
                  id="units-selector"
                  value={units}
                  disabled={!canModifyQuantity || !medicalQtyConfirmed}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="rounded-xl border border-[#E5E7EB] px-3 py-1.5 text-sm font-semibold bg-white disabled:bg-gray-100 disabled:text-[#6B7280]"
                >
                  {Array.from(
                    { length: canModifyQuantity ? selectedBank.maxUnits : 1 },
                    (_, i) => i + 1
                  ).map((u) => (
                    <option key={u} value={u}>
                      {u} Unit{u > 1 ? "s" : ""} ({u * UNIT_VOLUME_ML} ml)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {canModifyQuantity && (
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#1F2937] cursor-pointer">
                <input
                  type="checkbox"
                  checked={medicalQtyConfirmed}
                  onChange={(e) => handleMedicalQtyToggle(e.target.checked)}
                  className="w-4 h-4 accent-[#DC2626] rounded"
                />
                <span>
                  Prescribing doctor and medical requirements explicitly permit requesting more than 1 unit ({UNIT_VOLUME_ML} ml).
                </span>
              </label>
            )}
          </div>

          {/* Configurable Demo Charge Settings Toggle */}
          <div className="rounded-xl border border-[#E5E7EB] bg-gray-50 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-[#1F2937]">
                <SlidersHorizontal className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                <span>
                  <strong>Configurable Demo Charges (College Demo):</strong> Adjust illustrative charges or applicable tax if configured.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowChargeSettings((prev) => !prev)}
                className="text-xs font-bold text-[#DC2626] hover:text-[#B91C1C] underline cursor-pointer"
              >
                {showChargeSettings ? "Hide Charge Settings" : "Configure Demo Charges"}
              </button>
            </div>

            {showChargeSettings && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#E5E7EB] text-xs">
                <div>
                  <label htmlFor="cfg-processing" className="block font-semibold text-[#1F2937] mb-1">
                    Processing / Unit (₹)
                  </label>
                  <input
                    id="cfg-processing"
                    type="number"
                    min={0}
                    value={chargeConfig.processingChargePerUnit}
                    onChange={(e) =>
                      setChargeConfig((prev) => ({
                        ...prev,
                        processingChargePerUnit: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full px-2.5 py-1.5 border border-[#E5E7EB] rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-testing" className="block font-semibold text-[#1F2937] mb-1">
                    Testing / Unit (₹)
                  </label>
                  <input
                    id="cfg-testing"
                    type="number"
                    min={0}
                    value={chargeConfig.testingChargePerUnit}
                    onChange={(e) =>
                      setChargeConfig((prev) => ({
                        ...prev,
                        testingChargePerUnit: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full px-2.5 py-1.5 border border-[#E5E7EB] rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="cfg-service" className="block font-semibold text-[#1F2937] mb-1">
                    Service Charge (₹)
                  </label>
                  <input
                    id="cfg-service"
                    type="number"
                    min={0}
                    value={chargeConfig.serviceChargeFlat}
                    onChange={(e) =>
                      setChargeConfig((prev) => ({
                        ...prev,
                        serviceChargeFlat: Math.max(0, Number(e.target.value) || 0),
                      }))
                    }
                    className="w-full px-2.5 py-1.5 border border-[#E5E7EB] rounded-lg bg-white"
                  />
                </div>
                <div>
                  <label className="inline-flex items-center gap-1.5 font-semibold text-[#1F2937] mb-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={chargeConfig.taxEnabled}
                      onChange={(e) =>
                        setChargeConfig((prev) => ({
                          ...prev,
                          taxEnabled: e.target.checked,
                          taxPercent: e.target.checked && prev.taxPercent === 0 ? 5 : prev.taxPercent,
                        }))
                      }
                      className="accent-[#DC2626]"
                    />
                    <span>Applicable Tax (%)</span>
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={28}
                    disabled={!chargeConfig.taxEnabled}
                    value={chargeConfig.taxEnabled ? chargeConfig.taxPercent : 0}
                    onChange={(e) =>
                      setChargeConfig((prev) => ({
                        ...prev,
                        taxPercent: Math.min(28, Math.max(0, Number(e.target.value) || 0)),
                      }))
                    }
                    className="w-full px-2.5 py-1.5 border border-[#E5E7EB] rounded-lg bg-white disabled:bg-gray-100"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Dynamic Billing Table */}
          <div className="rounded-xl border border-[#E5E7EB] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#FEF2F2] border-b border-[#E5E7EB] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#DC2626]">
              <span>Estimated Service Charges Breakdown</span>
              <span>Demo Estimate Only</span>
            </div>
            <div className="p-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-[#1F2937]">
                <span>
                  Blood Request / Processing Charges ({charges.units} × ₹
                  {chargeConfig.processingChargePerUnit})
                </span>
                <span className="font-semibold">₹{charges.processingCharges}</span>
              </div>
              <div className="flex justify-between text-[#1F2937]">
                <span>
                  Applicable Testing Charges ({charges.units} × ₹
                  {chargeConfig.testingChargePerUnit})
                </span>
                <span className="font-semibold">₹{charges.testingCharges}</span>
              </div>
              <div className="flex justify-between text-[#1F2937]">
                <span>Applicable Service Charges</span>
                <span className="font-semibold">₹{charges.serviceCharges}</span>
              </div>
              <div className="flex justify-between text-[#6B7280]">
                <span>
                  Applicable Tax{" "}
                  {charges.taxEnabled && charges.taxPercent > 0
                    ? `(${charges.taxPercent}% Configured Demo)`
                    : "(None — GST not applied)"}
                </span>
                <span className="font-semibold">₹{charges.taxAmount}</span>
              </div>
              <div className="pt-3 border-t border-[#E5E7EB] flex justify-between items-center text-base font-extrabold text-[#1F2937]">
                <span>Total Estimated Amount</span>
                <span className="text-xl text-[#DC2626]">₹{charges.totalAmount}</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#FEF2F2]/70 border border-[#DC2626]/20 p-3.5 text-xs text-[#6B7280] flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Important Notice:</strong> Blood is not sold as a commercial product. Amounts above are illustrative demo charges for processing, testing, and service handling in this college project — not actual hospital quotations.
            </span>
          </div>
        </section>

        {/* Form Error Summary */}
        {Object.keys(errors).length > 0 && (
          <div
            role="alert"
            className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/40 p-4 text-xs sm:text-sm text-[#B91C1C] font-medium flex items-center gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Please review and fix the highlighted required fields above before submitting your blood request.
            </span>
          </div>
        )}

        {/* Prominent Apply for Blood Button */}
        <div className="bg-white rounded-2xl border border-[#E5E7EB] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <p className="text-xs text-[#6B7280]">
              {selectedBank.name} • {form.bloodGroup || "Select Blood Group"} •{" "}
              {charges.quantityMl} ml ({charges.units} Unit{charges.units > 1 ? "s" : ""})
            </p>
            <p className="text-xl font-extrabold text-[#DC2626]">
              Estimated Total: ₹{charges.totalAmount}
            </p>
          </div>
          <button
            type="submit"
            style={{ color: "#FFFFFF" }}
            className="blood-btn-primary px-7 py-3.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <Building2 className="w-4 h-4" aria-hidden="true" />
            <span>Apply for Blood</span>
          </button>
        </div>
      </form>
    </main>
  );
}

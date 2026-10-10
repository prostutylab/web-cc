"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Upload, X } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  department: string;
  batch: string;
  universityId: string;
  whyJoinClub: string;
  interestedCluster: string;
  whyInterestedCluster: string;
  strengthsWeaknesses: string;
  movieCharacter: string;
  softwareSkills: string[];
  otherSoftwareSkill: string;
  facebookUrl: string;
  linkedinUrl: string;
  cvFile: File | null;
}

interface FormErrors {
  [key: string]: string;
}

const DEPARTMENTS = [
  "Department of Business Administration- General",
  "Department of Business Administration in Accounting and Information Systems",
  "Department of Business Administration in Finance and Banking",
  "Department of Business Administration in Marketing",
  "Department of Business Administration in Management Studies",
  "Department of Information and Communication Technology",
  "Department of Environmental Science",
  "Department of Computer Science and Engineering",
  "Department of Economics",
  "Department of Disaster Management and Resilience",
  "Department of English",
  "Department of Development Studies",
  "Department of Public Administration",
  "Department of Sociology",
  "Department of International Relations",
  "Department of Law",
  "Department of Mass Communication and Journalism",
  "Department of Peace, Conflict and Human Rights",
];

const CLUSTERS = [
  "Administration, Corporate Affairs & Communication",
  "Logistics, Operations, Event Management & Hospitality",
  "Creative and Graphics, Digital Media, Documentation & Technical Affairs",
  "Academics, Content and Publications & Public Relations",
];

const SOFTWARE_SKILLS = [
  "Adobe Photoshop",
  "Wordpress",
  "Adobe Premiere Pro",
  "Adobe Illustrator",
  "Adobe After Effects",
  "DaVinci Resolve",
  "Blender",
  "Capcut",
  "Canva",
  "MS Excel",
  "Power BI",
  "SQL",
  "Python",
  "Figma",
  "N/A",
  "Other",
];

export default function BoardInRegisterPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    department: "",
    batch: "",
    universityId: "",
    whyJoinClub: "",
    interestedCluster: "",
    whyInterestedCluster: "",
    strengthsWeaknesses: "",
    movieCharacter: "",
    softwareSkills: [],
    otherSoftwareSkill: "",
    facebookUrl: "",
    linkedinUrl: "",
    cvFile: null,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [cvPreview, setCvPreview] = useState<string | null>(null);
  const router = useRouter();

  const handleFormChange = (field: string, value: string | string[] | File | null) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => {
      const skills = [...prev.softwareSkills];
      const index = skills.indexOf(skill);
      if (index > -1) {
        skills.splice(index, 1);
      } else {
        skills.push(skill);
      }
      return { ...prev, softwareSkills: skills };
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          cvFile: "File size must be less than 5MB",
        }));
        return;
      }
      if (!file.type.includes("pdf") && !file.type.includes("doc") && !file.type.includes("docx")) {
        setErrors((prev) => ({
          ...prev,
          cvFile: "Only PDF and DOC files are allowed",
        }));
        return;
      }
      handleFormChange("cvFile", file);
      setCvPreview(file.name);
      setErrors((prev) => ({
        ...prev,
        cvFile: "",
      }));
    }
  };

  const countWords = (text: string): number => {
    return text.trim().split(/\s+/).filter((word) => word.length > 0).length;
  };

  const validateStep1 = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.department) newErrors.department = "Department is required";
    if (!formData.batch) newErrors.batch = "Batch is required";
    if (!formData.universityId.trim()) newErrors.universityId = "University ID is required";
    if (!formData.whyJoinClub.trim()) newErrors.whyJoinClub = "This field is required";
    else if (countWords(formData.whyJoinClub) > 100)
      newErrors.whyJoinClub = "Maximum 100 words allowed";
    if (!formData.interestedCluster) newErrors.interestedCluster = "Please select a cluster";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.whyInterestedCluster.trim())
      newErrors.whyInterestedCluster = "This field is required";
    else if (countWords(formData.whyInterestedCluster) > 100)
      newErrors.whyInterestedCluster = "Maximum 100 words allowed";
    if (!formData.strengthsWeaknesses.trim())
      newErrors.strengthsWeaknesses = "This field is required";
    else if (countWords(formData.strengthsWeaknesses) > 100)
      newErrors.strengthsWeaknesses = "Maximum 100 words allowed";
    if (!formData.movieCharacter.trim())
      newErrors.movieCharacter = "This field is required";
    if (!formData.facebookUrl.trim()) newErrors.facebookUrl = "Facebook URL is required";
    if (!formData.cvFile) newErrors.cvFile = "CV upload is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(1);
    setErrorMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;

    setIsLoading(true);
    setErrorMessage("");

    try {
      // First upload CV to Supabase
      let cvUrl = null;
      if (formData.cvFile) {
        const formDataUpload = new FormData();
        formDataUpload.append("file", formData.cvFile);
        formDataUpload.append("fileName", `${formData.universityId}_${Date.now()}.${formData.cvFile.name.split('.').pop()}`);

        const uploadResponse = await fetch("/api/boardin/upload-cv", {
          method: "POST",
          body: formDataUpload,
        });

        if (!uploadResponse.ok) {
          const errorData = await uploadResponse.json();
          throw new Error(errorData.error || "Failed to upload CV");
        }

        const uploadData = await uploadResponse.json();
        cvUrl = uploadData.url;
      }

      // Then submit form data
      const response = await fetch("/api/boardin/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          cvUrl,
          cvFile: undefined, // Don't send file in JSON
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      // Redirect to success page
      router.push("/events/board-in?success=true");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "An error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-6 flex justify-center">
            <img
              src="/boardin.png"
              alt="BOARD-IN"
              className=" object-contain"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-secondary mb-2">
           StudyIN Presents BOARD-IN Registration
          </h1>
          <p className="text-gray-600">Join BUP Career Club</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center flex-1">
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-full font-semibold text-white transition-all ${
                  currentStep >= 1 ? "bg-primary" : "bg-gray-300"
                }`}
              >
                1
              </div>
              <div
                className={`flex-1 h-1 mx-4 transition-all ${
                  currentStep >= 2 ? "bg-primary" : "bg-gray-300"
                }`}
              />
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-full font-semibold transition-all ${
                  currentStep >= 2
                    ? "bg-primary text-white"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                2
              </div>
            </div>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span className={currentStep === 1 ? "text-primary font-semibold" : ""}>
              Personal Information
            </span>
            <span className={currentStep === 2 ? "text-primary font-semibold" : ""}>
              Additional Details
            </span>
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">{errorMessage}</p>
          </div>
        )}

        {/* Form Content */}
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 lg:p-10">
          {currentStep === 1 ? (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-secondary mb-6">
                Step 1: Personal Information
              </h2>

              {/* Name */}
              <div>
                <label htmlFor="bi-field-1" className="block text-sm font-medium text-gray-700 mb-2">
                  Name <span className="text-error">*</span>
                </label>
                <input id="bi-field-1"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleFormChange("name", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="bi-field-2" className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-error">*</span>
                </label>
                <input id="bi-field-2"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleFormChange("email", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>

              {/* Department */}
              <div>
                <label htmlFor="bi-field-3" className="block text-sm font-medium text-gray-700 mb-2">
                  Department <span className="text-error">*</span>
                </label>
                <select id="bi-field-3"
                  value={formData.department}
                  onChange={(e) => handleFormChange("department", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.department ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select your department</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {errors.department && (
                  <p className="mt-1 text-sm text-red-600">{errors.department}</p>
                )}
              </div>

              {/* Batch */}
              <div>
                <label htmlFor="bi-field-4" className="block text-sm font-medium text-gray-700 mb-2">
                  Batch <span className="text-error">*</span>
                </label>
                <select id="bi-field-4"
                  value={formData.batch}
                  onChange={(e) => handleFormChange("batch", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.batch ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select your batch</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                </select>
                {errors.batch && (
                  <p className="mt-1 text-sm text-red-600">{errors.batch}</p>
                )}
              </div>

              {/* University ID */}
              <div>
                <label htmlFor="bi-field-5" className="block text-sm font-medium text-gray-700 mb-2">
                  University ID <span className="text-error">*</span>
                </label>
                <input id="bi-field-5"
                  type="text"
                  value={formData.universityId}
                  onChange={(e) => handleFormChange("universityId", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.universityId ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="24250000001"
                />
                {errors.universityId && (
                  <p className="mt-1 text-sm text-red-600">{errors.universityId}</p>
                )}
              </div>

              {/* Why Join Club */}
              <div>
                <label htmlFor="bi-field-6" className="block text-sm font-medium text-gray-700 mb-2">
                  Why do you want to join BUP Career Club? (100 words. Do not use AI){" "}
                  <span className="text-error">*</span>
                </label>
                <textarea id="bi-field-6"
                  value={formData.whyJoinClub}
                  onChange={(e) => handleFormChange("whyJoinClub", e.target.value)}
                  rows={5}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.whyJoinClub ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Write your answer here..."
                />
                {errors.whyJoinClub && (
                  <p className="mt-1 text-sm text-red-600">{errors.whyJoinClub}</p>
                )}
              </div>

              {/* Interested Cluster */}
              <div>
                <label htmlFor="bi-field-7" className="block text-sm font-medium text-gray-700 mb-2">
                  The Cluster of Departments you are interested to join{" "}
                  <span className="text-error">*</span>
                </label>
                <select id="bi-field-7"
                  value={formData.interestedCluster}
                  onChange={(e) => handleFormChange("interestedCluster", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.interestedCluster ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Select a cluster</option>
                  {CLUSTERS.map((cluster) => (
                    <option key={cluster} value={cluster}>
                      {cluster}
                    </option>
                  ))}
                </select>
                {errors.interestedCluster && (
                  <p className="mt-1 text-sm text-red-600">{errors.interestedCluster}</p>
                )}
              </div>

              {/* Next Button */}
              <div className="flex justify-end pt-6">
                <button
                  onClick={handleNextStep}
                  className="flex items-center px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Next <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-secondary mb-6">
                Step 2: Additional Details
              </h2>

              {/* Why Interested Cluster */}
              <div>
                <label htmlFor="bi-field-8" className="block text-sm font-medium text-gray-700 mb-2">
                  Why are you interested to join these departments? (100 words){" "}
                  <span className="text-error">*</span>
                </label>
                <textarea id="bi-field-8"
                  value={formData.whyInterestedCluster}
                  onChange={(e) =>
                    handleFormChange("whyInterestedCluster", e.target.value)
                  }
                  rows={5}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.whyInterestedCluster ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Write your answer here..."
                />
                {errors.whyInterestedCluster && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.whyInterestedCluster}
                  </p>
                )}
              </div>

              {/* Strengths & Weaknesses */}
              <div>
                <label htmlFor="bi-field-9" className="block text-sm font-medium text-gray-700 mb-2">
                  Mention two strengths & two weaknesses that you possess. How do you
                  think these attributes might affect/enhance your career progression?
                  (100 words) <span className="text-error">*</span>
                </label>
                <textarea id="bi-field-9"
                  value={formData.strengthsWeaknesses}
                  onChange={(e) => handleFormChange("strengthsWeaknesses", e.target.value)}
                  rows={5}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.strengthsWeaknesses ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Write your answer here..."
                />
                {errors.strengthsWeaknesses && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.strengthsWeaknesses}
                  </p>
                )}
              </div>

              {/* Movie Character */}
              <div>
                <label htmlFor="bi-field-10" className="block text-sm font-medium text-gray-700 mb-2">
                  If you were in a movie, which movie would it be and which character
                  would you play? <span className="text-error">*</span>
                </label>
                <input id="bi-field-10"
                  type="text"
                  value={formData.movieCharacter}
                  onChange={(e) => handleFormChange("movieCharacter", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.movieCharacter ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter Movie Name"
                />
                {errors.movieCharacter && (
                  <p className="mt-1 text-sm text-red-600">{errors.movieCharacter}</p>
                )}
              </div>

              {/* Software Skills */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Software Expertise/Skills (If any):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SOFTWARE_SKILLS.map((skill) => (
                    <label
                      key={skill}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={formData.softwareSkills.includes(skill)}
                        onChange={() => handleSkillToggle(skill)}
                        className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                      />
                      <span className="text-sm text-gray-700">{skill}</span>
                    </label>
                  ))}
                </div>
                {formData.softwareSkills.includes("Other") && (
                  <div className="mt-4">
                    <input
                      type="text"
                      value={formData.otherSoftwareSkill}
                      onChange={(e) =>
                        handleFormChange("otherSoftwareSkill", e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Specify other software skills"
                    />
                  </div>
                )}
              </div>

              {/* Facebook URL */}
              <div>
                <label htmlFor="bi-field-11" className="block text-sm font-medium text-gray-700 mb-2">
                  Facebook ID URL <span className="text-error">*</span>
                </label>
                <input id="bi-field-11"
                  type="url"
                  value={formData.facebookUrl}
                  onChange={(e) => handleFormChange("facebookUrl", e.target.value)}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.facebookUrl ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="https://facebook.com/yourprofile"
                />
                {errors.facebookUrl && (
                  <p className="mt-1 text-sm text-red-600">{errors.facebookUrl}</p>
                )}
              </div>

              {/* LinkedIn URL */}
              <div>
                <label htmlFor="bi-field-12" className="block text-sm font-medium text-gray-700 mb-2">
                  LinkedIn ID URL (if any)
                </label>
                <input id="bi-field-12"
                  type="url"
                  value={formData.linkedinUrl}
                  onChange={(e) => handleFormChange("linkedinUrl", e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>

              {/* CV Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload CV <span className="text-error">*</span>
                </label>
                {!cvPreview ? (
                  <div className="mt-1">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-8 h-8 mb-2 text-gray-500" />
                        <p className="mb-2 text-sm text-gray-500">
                          <span className="font-semibold">Click to upload</span> or drag and
                          drop
                        </p>
                        <p className="text-xs text-gray-500">
                          PDF, DOC, DOCX (MAX. 5MB)
                        </p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="mt-1">
                    <div className="flex items-center justify-between p-4 bg-primary/10 border-2 border-primary rounded-lg">
                      <div className="flex items-center space-x-3 flex-1">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                            <Upload className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {cvPreview}
                          </p>
                          <p className="text-xs text-gray-500">
                            CV uploaded successfully
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <label className="cursor-pointer">
                          <span className="px-3 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                            Replace
                          </span>
                          <input
                            type="file"
                            className="hidden"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            handleFormChange("cvFile", null);
                            setCvPreview(null);
                          }}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove CV"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {errors.cvFile && (
                  <p className="mt-1 text-sm text-red-600">{errors.cvFile}</p>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <button
                  onClick={handlePrevStep}
                  className="flex items-center px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Previous
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex items-center px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Submitting..." : "Submit Registration"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

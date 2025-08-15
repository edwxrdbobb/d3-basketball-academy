"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import {
  Loader2,
  User,
  Heart,
  ShoppingBasketIcon as Basketball,
  CreditCard,
  FileText,
  ArrowRight,
  ArrowLeft,
} from "lucide-react"
import Image from "next/image"

export default function ApplicationPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    // Player Information
    playerFullName: "",
    playerDateOfBirth: "",
    playerAge: "",
    playerGender: "",
    playerNationality: "",

    // Parent/Guardian Information
    parentFullName: "",
    parentRelationship: "",
    parentPhone: "",
    parentEmail: "",
    emergencyContact: "",

    // Medical Information
    hasMedicalConditions: false,
    medicalConditionsDetails: "",
    allergies: "",
    currentMedications: "",

    // Basketball Background
    hasBasketballExperience: false,
    previousTeams: "",
    preferredPosition: "",

    // Program Enrollment
    ageGroup: "",
    skillLevel: "",
    tshirtSize: "",

    // Payment Information
    paymentMethod: "",
    paymentDate: "",
    receiptTransactionNo: "",

    // Consent & Agreement
    consentParticipation: false,
    acknowledgeNonRefundable: false,
    agreeRulesPolicies: false,
    consentMediaUse: false,
    parentSignature: "",
    signatureDate: "",
  })

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      router.push("/auth")
      return
    }
    setUser(user)

    // Pre-fill some fields if user data is available
    if (user.user_metadata) {
      setFormData((prev) => ({
        ...prev,
        parentEmail: user.email || "",
        parentFullName: user.user_metadata.full_name || "",
        parentPhone: user.user_metadata.phone || "",
      }))
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async () => {
    if (!user) return

    setIsLoading(true)
    setMessage(null)

    try {
      const applicationData = {
        user_id: user.id,
        player_full_name: formData.playerFullName,
        player_date_of_birth: formData.playerDateOfBirth,
        player_age: Number.parseInt(formData.playerAge),
        player_gender: formData.playerGender,
        player_nationality: formData.playerNationality,
        parent_full_name: formData.parentFullName,
        parent_relationship: formData.parentRelationship,
        parent_phone: formData.parentPhone,
        parent_email: formData.parentEmail,
        emergency_contact: formData.emergencyContact,
        has_medical_conditions: formData.hasMedicalConditions,
        medical_conditions_details: formData.medicalConditionsDetails,
        allergies: formData.allergies,
        current_medications: formData.currentMedications,
        has_basketball_experience: formData.hasBasketballExperience,
        previous_teams: formData.previousTeams,
        preferred_position: formData.preferredPosition,
        age_group: formData.ageGroup,
        skill_level: formData.skillLevel,
        tshirt_size: formData.tshirtSize,
        payment_method: formData.paymentMethod,
        payment_date: formData.paymentDate || null,
        receipt_transaction_no: formData.receiptTransactionNo,
        consent_participation: formData.consentParticipation,
        acknowledge_non_refundable: formData.acknowledgeNonRefundable,
        agree_rules_policies: formData.agreeRulesPolicies,
        consent_media_use: formData.consentMediaUse,
        parent_signature: formData.parentSignature,
        signature_date: formData.signatureDate || new Date().toISOString().split("T")[0],
      }

      const { error } = await supabase.from("applications").insert([applicationData])

      if (error) throw error

      setMessage({
        type: "success",
        text: "Application submitted successfully! We will review your application and get back to you soon.",
      })

      // Redirect to dashboard after a delay
      setTimeout(() => {
        router.push("/dashboard")
      }, 3000)
    } catch (error: any) {
      setMessage({
        type: "error",
        text: error.message || "An error occurred while submitting your application",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const nextStep = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const steps = [
    { number: 1, title: "Player Info", icon: User },
    { number: 2, title: "Parent/Guardian", icon: User },
    { number: 3, title: "Medical Info", icon: Heart },
    { number: 4, title: "Basketball", icon: Basketball },
    { number: 5, title: "Payment", icon: CreditCard },
    { number: 6, title: "Consent", icon: FileText },
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-d3-dark-blue via-d3-darker-blue to-brand-900 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-d3-lime" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-d3-dark-blue via-d3-darker-blue to-brand-900 py-8">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Image src="/logo.png" alt="D3 Logo" width={60} height={60} className="mr-4" />
            <div>
              <h1 className="text-4xl font-black text-white">D3 BASKETBALL ACADEMY</h1>
              <p className="text-d3-lime font-semibold">Discover Your Game. Build Your Future.</p>
            </div>
          </div>
          <div className="text-white/80 space-y-1">
            <p>📍 16 Upper Brook Street, Freetown, Sierra Leone</p>
            <p>📞 +23290294565 | +23275452920</p>
            <p>📧 d3basketball.sl@gmail.com</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = currentStep === step.number
              const isCompleted = currentStep > step.number

              return (
                <div key={step.number} className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      isActive
                        ? "bg-d3-lime text-black"
                        : isCompleted
                          ? "bg-green-500 text-white"
                          : "bg-white/20 text-white/60"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`text-xs font-medium ${
                      isActive ? "text-d3-lime" : isCompleted ? "text-green-400" : "text-white/60"
                    }`}
                  >
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div
                      className={`absolute top-6 w-16 h-0.5 ${isCompleted ? "bg-green-500" : "bg-white/20"}`}
                      style={{ left: `${(index + 1) * 16.66}%` }}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Form Card */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-d3-dark-blue">
              Step {currentStep}: {steps[currentStep - 1].title}
            </CardTitle>
            <CardDescription>Please fill out all required information accurately</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Player Information */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="playerFullName">Full Name *</Label>
                    <Input
                      id="playerFullName"
                      value={formData.playerFullName}
                      onChange={(e) => handleInputChange("playerFullName", e.target.value)}
                      placeholder="Enter player's full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="playerDateOfBirth">Date of Birth *</Label>
                    <Input
                      id="playerDateOfBirth"
                      type="date"
                      value={formData.playerDateOfBirth}
                      onChange={(e) => handleInputChange("playerDateOfBirth", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="playerAge">Age *</Label>
                    <Input
                      id="playerAge"
                      type="number"
                      value={formData.playerAge}
                      onChange={(e) => handleInputChange("playerAge", e.target.value)}
                      placeholder="Age"
                      min="6"
                      max="21"
                      required
                    />
                  </div>
                  <div>
                    <Label>Gender *</Label>
                    <RadioGroup
                      value={formData.playerGender}
                      onValueChange={(value) => handleInputChange("playerGender", value)}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="male" />
                        <Label htmlFor="male">Male</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="female" />
                        <Label htmlFor="female">Female</Label>
                      </div>
                    </RadioGroup>
                  </div>
                  <div>
                    <Label htmlFor="playerNationality">Nationality *</Label>
                    <Input
                      id="playerNationality"
                      value={formData.playerNationality}
                      onChange={(e) => handleInputChange("playerNationality", e.target.value)}
                      placeholder="e.g., Sierra Leonean"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Parent/Guardian Information */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="parentFullName">Full Name *</Label>
                    <Input
                      id="parentFullName"
                      value={formData.parentFullName}
                      onChange={(e) => handleInputChange("parentFullName", e.target.value)}
                      placeholder="Parent/Guardian full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="parentRelationship">Relationship to Player *</Label>
                    <Select
                      value={formData.parentRelationship}
                      onValueChange={(value) => handleInputChange("parentRelationship", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select relationship" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="father">Father</SelectItem>
                        <SelectItem value="mother">Mother</SelectItem>
                        <SelectItem value="guardian">Guardian</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="parentPhone">Phone Number *</Label>
                    <Input
                      id="parentPhone"
                      type="tel"
                      value={formData.parentPhone}
                      onChange={(e) => handleInputChange("parentPhone", e.target.value)}
                      placeholder="+232..."
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="parentEmail">Email Address *</Label>
                    <Input
                      id="parentEmail"
                      type="email"
                      value={formData.parentEmail}
                      onChange={(e) => handleInputChange("parentEmail", e.target.value)}
                      placeholder="email@example.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="emergencyContact">Emergency Contact (if different)</Label>
                  <Input
                    id="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                    placeholder="Name and phone number"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Medical Information */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div>
                  <Label>Does the player have any medical condition(s)?</Label>
                  <RadioGroup
                    value={formData.hasMedicalConditions.toString()}
                    onValueChange={(value) => handleInputChange("hasMedicalConditions", value === "true")}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="true" id="medical-yes" />
                      <Label htmlFor="medical-yes">Yes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="false" id="medical-no" />
                      <Label htmlFor="medical-no">No</Label>
                    </div>
                  </RadioGroup>
                </div>
                {formData.hasMedicalConditions && (
                  <div>
                    <Label htmlFor="medicalConditionsDetails">Please specify medical conditions</Label>
                    <Textarea
                      id="medicalConditionsDetails"
                      value={formData.medicalConditionsDetails}
                      onChange={(e) => handleInputChange("medicalConditionsDetails", e.target.value)}
                      placeholder="Describe any medical conditions"
                    />
                  </div>
                )}
                <div>
                  <Label htmlFor="allergies">Allergies</Label>
                  <Textarea
                    id="allergies"
                    value={formData.allergies}
                    onChange={(e) => handleInputChange("allergies", e.target.value)}
                    placeholder="List any known allergies"
                  />
                </div>
                <div>
                  <Label htmlFor="currentMedications">Current Medications</Label>
                  <Textarea
                    id="currentMedications"
                    value={formData.currentMedications}
                    onChange={(e) => handleInputChange("currentMedications", e.target.value)}
                    placeholder="List current medications"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Basketball Background */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div>
                  <Label>Has the player ever played basketball before?</Label>
                  <RadioGroup
                    value={formData.hasBasketballExperience.toString()}
                    onValueChange={(value) => handleInputChange("hasBasketballExperience", value === "true")}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="true" id="basketball-yes" />
                      <Label htmlFor="basketball-yes">Yes</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="false" id="basketball-no" />
                      <Label htmlFor="basketball-no">No</Label>
                    </div>
                  </RadioGroup>
                </div>
                {formData.hasBasketballExperience && (
                  <div>
                    <Label htmlFor="previousTeams">Previous Teams/Clubs (if any)</Label>
                    <Input
                      id="previousTeams"
                      value={formData.previousTeams}
                      onChange={(e) => handleInputChange("previousTeams", e.target.value)}
                      placeholder="List previous teams or clubs"
                    />
                  </div>
                )}
                <div>
                  <Label>Preferred Position</Label>
                  <RadioGroup
                    value={formData.preferredPosition}
                    onValueChange={(value) => handleInputChange("preferredPosition", value)}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="guard" id="guard" />
                      <Label htmlFor="guard">Guard</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="forward" id="forward" />
                      <Label htmlFor="forward">Forward</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="center" id="center" />
                      <Label htmlFor="center">Center</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="not_sure" id="not_sure" />
                      <Label htmlFor="not_sure">Not Sure</Label>
                    </div>
                  </RadioGroup>
                </div>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-d3-dark-blue">Program Enrollment</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label>Age Group *</Label>
                      <Select value={formData.ageGroup} onValueChange={(value) => handleInputChange("ageGroup", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select age group" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="u10">U-10</SelectItem>
                          <SelectItem value="u12">U-12</SelectItem>
                          <SelectItem value="u14">U-14</SelectItem>
                          <SelectItem value="u16">U-16</SelectItem>
                          <SelectItem value="u18">U-18</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Skill Level *</Label>
                      <Select
                        value={formData.skillLevel}
                        onValueChange={(value) => handleInputChange("skillLevel", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select skill level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>T-Shirt Size *</Label>
                      <Select
                        value={formData.tshirtSize}
                        onValueChange={(value) => handleInputChange("tshirtSize", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="xs">XS</SelectItem>
                          <SelectItem value="s">S</SelectItem>
                          <SelectItem value="m">M</SelectItem>
                          <SelectItem value="l">L</SelectItem>
                          <SelectItem value="xl">XL</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Payment Information */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="bg-d3-lime/10 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-d3-dark-blue mb-2">Registration Fee</h3>
                  <p className="text-2xl font-bold text-d3-dark-blue">Le 5,000</p>
                </div>
                <div>
                  <Label>Payment Method *</Label>
                  <RadioGroup
                    value={formData.paymentMethod}
                    onValueChange={(value) => handleInputChange("paymentMethod", value)}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash">Cash</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="mobile_money" id="mobile_money" />
                      <Label htmlFor="mobile_money">Mobile Money</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="bank_transfer" id="bank_transfer" />
                      <Label htmlFor="bank_transfer">Bank Transfer</Label>
                    </div>
                  </RadioGroup>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="paymentDate">Payment Date</Label>
                    <Input
                      id="paymentDate"
                      type="date"
                      value={formData.paymentDate}
                      onChange={(e) => handleInputChange("paymentDate", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="receiptTransactionNo">Receipt/Transaction No</Label>
                    <Input
                      id="receiptTransactionNo"
                      value={formData.receiptTransactionNo}
                      onChange={(e) => handleInputChange("receiptTransactionNo", e.target.value)}
                      placeholder="Enter receipt or transaction number"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Consent & Agreement */}
            {currentStep === 6 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-d3-dark-blue">Consent & Agreement</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="consentParticipation"
                      checked={formData.consentParticipation}
                      onCheckedChange={(checked) => handleInputChange("consentParticipation", checked)}
                    />
                    <Label htmlFor="consentParticipation" className="text-sm">
                      I give consent for my child to participate in the D3 Basketball Academy program.
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="acknowledgeNonRefundable"
                      checked={formData.acknowledgeNonRefundable}
                      onCheckedChange={(checked) => handleInputChange("acknowledgeNonRefundable", checked)}
                    />
                    <Label htmlFor="acknowledgeNonRefundable" className="text-sm">
                      I acknowledge the registration fee of Le 5,000 is non-refundable.
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="agreeRulesPolicies"
                      checked={formData.agreeRulesPolicies}
                      onCheckedChange={(checked) => handleInputChange("agreeRulesPolicies", checked)}
                    />
                    <Label htmlFor="agreeRulesPolicies" className="text-sm">
                      I agree to comply with all academy rules and policies.
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="consentMediaUse"
                      checked={formData.consentMediaUse}
                      onCheckedChange={(checked) => handleInputChange("consentMediaUse", checked)}
                    />
                    <Label htmlFor="consentMediaUse" className="text-sm">
                      I consent to the use of my child's images/videos for promotional purposes.
                    </Label>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="parentSignature">Signature of Parent/Guardian *</Label>
                    <Input
                      id="parentSignature"
                      value={formData.parentSignature}
                      onChange={(e) => handleInputChange("parentSignature", e.target.value)}
                      placeholder="Type your full name as signature"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="signatureDate">Date</Label>
                    <Input
                      id="signatureDate"
                      type="date"
                      value={formData.signatureDate}
                      onChange={(e) => handleInputChange("signatureDate", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex items-center bg-transparent"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              {currentStep < 6 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="bg-d3-lime hover:bg-lime-500 text-black font-bold flex items-center"
                >
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={
                    isLoading ||
                    !formData.consentParticipation ||
                    !formData.acknowledgeNonRefundable ||
                    !formData.agreeRulesPolicies ||
                    !formData.parentSignature
                  }
                  className="bg-d3-lime hover:bg-lime-500 text-black font-bold flex items-center"
                >
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit Application
                </Button>
              )}
            </div>

            {message && (
              <Alert
                className={`mt-4 ${message.type === "error" ? "border-red-500 text-red-700" : "border-green-500 text-green-700"}`}
              >
                <AlertDescription>{message.text}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

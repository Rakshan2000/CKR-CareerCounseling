import { useState } from "react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { ChevronDownIcon } from "lucide-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { Calendar } from "../components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { CreditCard, GraduationCap, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";
import { callCreateCandidate, callhandlePaymentChange } from "../services";

export default function Form() {

  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date | undefined>(undefined)

  const [formData, setFormData] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Phone: "",
    DateofBirth: undefined as Date | undefined,
    Grade: "",
    College: "",
    FieldOfInterest: "",
    CareerGoal: "",
    Notes: "",
    Terms: "",
    PaymentID: "",
  });

  // const [paymentData, setPaymentData] = useState({
  //   cardNumber: "",
  //   cardName: "",
  //   expiryDate: "",
  //   cvv: "",
  // });

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePaymentChange = async (amount: any, formData: any) => {
    const data = await callhandlePaymentChange(amount, formData, setFormData, setPaymentCompleted);
    console.log("Response from backend:", data);
    console.log("Payment of amount:", amount, "processed.", formData);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data before submission:", formData);
    // Validate form
    if (!formData.FirstName || !formData.LastName || !formData.Phone) {
      alert("Please fill in all required fields");
      return;
    }

    if (!termsAccepted) {
      alert("Please accept the terms and conditions");
      return;
    }

    try {
      const data = await callCreateCandidate(formData);
      console.log("Response from backend:", data);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
      // alert("An error occurred while submitting the form. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="mb-2">Registration Successful!</h2>
          <p className="text-gray-600 mb-4">
            Thank you for registering for career counseling.
            <span className="font-medium">{formData.Email}</span>
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Our counselor will contact you to confirm your session slot.
          </p>
          <Button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                FirstName: "",
                LastName: "",
                Email: "",
                Phone: "",
                DateofBirth: undefined,
                Grade: "",
                College: "",
                FieldOfInterest: "",
                CareerGoal: "",
                Notes: "",
                Terms: "",
                PaymentID: "",
              });
              setTermsAccepted(false);
              setPaymentCompleted(false);
            }}
            variant="outline"
          >
            Submit Another Registration
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <h1>Career Counseling Registration</h1>
          </div>
          <p className="text-gray-600">
            Book your personalized career guidance slot
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="p-6 mb-6">
            <h2 className="mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="FirstName" className="pb-2">
                  First Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="FirstName"
                  value={formData.FirstName}
                  onChange={(e) => handleInputChange("FirstName", e.target.value)}
                  placeholder="Enter first name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="LastName" className="pb-2">
                  Last Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="LastName"
                  value={formData.LastName}
                  onChange={(e) => handleInputChange("LastName", e.target.value)}
                  placeholder="Enter last name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="Email" className="pb-2">
                  Email Address
                </Label>
                <Input
                  id="Email"
                  type="Email"
                  value={formData.Email}
                  onChange={(e) => handleInputChange("Email", e.target.value)}
                  placeholder="student@example.com"
                />
              </div>
              <div>
                <Label htmlFor="Phone" className="pb-2">
                  Phone Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="Phone"
                  type="tel"
                  value={formData.Phone}
                  onChange={(e) => handleInputChange("Phone", e.target.value)}
                  placeholder="10 digits"
                  required
                />
              </div>
              <div>
                <Label className="pb-2">Date of Birth</Label>
                {/* <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.DateofBirth ? (
                        format(formData.DateofBirth, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.DateofBirth}
                      onSelect={(date) => {
                        const formattedDate = date ? format(date, "yyyy-MM-dd") : ""; // Format the date
                        handleInputChange("DateofBirth", formattedDate); // Update formData with the formatted date
                      }}
                    />
                  </PopoverContent>
                </Popover> */}
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      id="date"
                      className="w-48 justify-between font-normal"
                    >
                      {date ? date.toLocaleDateString() : "Select date"}
                      <ChevronDownIcon />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      captionLayout="dropdown"
                      onSelect={(date) => {
                        setDate(date)
                        setOpen(false)
                        // console.log("Selected date:", date);
                        const formattedDate = date ? format(date, "yyyy-MM-dd") : "";
                        // console.log("Formatted date:", formattedDate);
                        handleInputChange("DateofBirth", formattedDate); // Update formData with the formatted date
                      }}
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label htmlFor="Grade" className="pb-2">Current Grade/Year</Label>
                <Select
                  value={formData.Grade}
                  onValueChange={(value) => handleInputChange("Grade", value)}
                >
                  <SelectTrigger id="Grade">
                    <SelectValue placeholder="Select grade" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="9">Class 9</SelectItem>
                    <SelectItem value="10">SSLC / Class 10</SelectItem>
                    <SelectItem value="11">PU I</SelectItem>
                    <SelectItem value="12">PU II</SelectItem>
                    <SelectItem value="Diploma">Diploma</SelectItem>
                    <SelectItem value="Undergrade">Undergrade</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="College" className="pb-2">School/College Name</Label>
                <Input
                  id="College"
                  value={formData.College}
                  onChange={(e) => handleInputChange("College", e.target.value)}
                  placeholder="Enter institution name"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6 mb-6">
            <h2 className="mb-4">Counseling Details</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="FieldOfInterest" className="pb-2">
                  Career Fields of Interest / Pursuing
                </Label>
                <Input
                  id="FieldOfInterest"
                  value={formData.FieldOfInterest}
                  onChange={(e) => handleInputChange("FieldOfInterest", e.target.value)}
                  placeholder="e.g., Technology, Medicine, Business"
                />
              </div>
              <div>
                <Label htmlFor="CareerGoal" className="pb-2">Current Career Goals</Label>
                <Textarea
                  id="CareerGoal"
                  value={formData.CareerGoal}
                  onChange={(e) => handleInputChange("CareerGoal", e.target.value)}
                  placeholder="Tell us about your career aspirations and goals..."
                  rows={3}
                />
              </div>
              {/* <div>
                <Label className="mb-3 block" >
                  Session Type <span className="text-red-500">*</span>
                </Label>
                <RadioGroup
                  value={formData.sessionType}
                  onValueChange={(value) => handleInputChange("sessionType", value)}
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="basic" id="basic" />
                    <Label htmlFor="basic" className="flex-1 cursor-pointer">
                      <div>Basic Session (30 min) - $49</div>
                      <p className="text-sm text-gray-500">
                        Initial career assessment and guidance
                      </p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="standard" id="standard" />
                    <Label htmlFor="standard" className="flex-1 cursor-pointer">
                      <div>Standard Session (60 min) - $89</div>
                      <p className="text-sm text-gray-500">
                        In-depth career counseling with action plan
                      </p>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="premium" id="premium" />
                    <Label htmlFor="premium" className="flex-1 cursor-pointer">
                      <div>Premium Session (90 min) - $129</div>
                      <p className="text-sm text-gray-500">
                        Comprehensive assessment with personality testing
                      </p>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
               <div>
                <Label>Preferred Session Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.preferredDate ? (
                        format(formData.preferredDate, "PPP")
                      ) : (
                        <span>Select preferred date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.preferredDate}
                      onSelect={(date) => handleInputChange("preferredDate", date)}
                      initialFocus
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div> */}
              <div>
                <Label htmlFor="Notes" className="pb-2">Additional Notes</Label>
                <Textarea
                  id="Notes"
                  value={formData.Notes}
                  onChange={(e) => handleInputChange("Notes", e.target.value)}
                  placeholder="Any specific topics or concerns you'd like to discuss..."
                  rows={3}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6 mb-6">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-gray-700" />
              <h2>Payment Information</h2>
            </div>
            {/* <div className="space-y-4">
              <div>
                <Label htmlFor="cardName">
                  Cardholder Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="cardName"
                  value={paymentData.cardName}
                  onChange={(e) => handlePaymentChange("cardName", e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <Label htmlFor="cardNumber">
                  Card Number <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="cardNumber"
                  value={paymentData.cardNumber}
                  onChange={(e) => handlePaymentChange("cardNumber", e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiryDate">
                    Expiry Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="expiryDate"
                    value={paymentData.expiryDate}
                    onChange={(e) => handlePaymentChange("expiryDate", e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">
                    CVV <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="cvv"
                    value={paymentData.cvv}
                    onChange={(e) => handlePaymentChange("cvv", e.target.value)}
                    placeholder="123"
                    maxLength={4}
                    type="password"
                    required
                  />
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-800">
                  🔒 Your payment information is secure and encrypted. We never store your full card details.
                </p>
              </div>
            </div> */}
            <p className="text-gray-700">
              As part of the registration process, a non-refundable session fee of <span className="font-bold">100 Rs</span> will be charged to confirm your counseling slot.
            </p>
            <Button
              type="button"
              variant="outline"
              size="lg"
              className={`mt-4 ${paymentCompleted
                ? "bg-gray-300 border-gray-400 text-gray-600 cursor-not-allowed"
                : "bg-green-100 border-green-300 text-green-800 hover:bg-green-200"
                }`}
              onClick={() => {
                if (!paymentCompleted) {
                  const paymentAmount = import.meta.env.VITE_PAYMENT_AMOUNT;
                  console.log("Payment Amount:", paymentAmount);
                  handlePaymentChange(paymentAmount, formData);
                }
              }}
              disabled={paymentCompleted} // Disable the button if payment is completed
            >
              {paymentCompleted ? "Payment Completed" : "Confirm Payment"}
            </Button>
          </Card>

          <Card className="p-6 mb-6">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={termsAccepted}
                onCheckedChange={(checked) => {
                  const isChecked = checked as boolean;
                  setTermsAccepted(isChecked); // Update the termsAccepted state
                  handleInputChange("Terms", isChecked ? "true" : "false"); // Store "true" or "false" as a string
                  console.log("Terms accepted:", isChecked ? "true" : "false");
                }}
                className="border-black"
              />
              <Label htmlFor="terms" className="cursor-pointer leading-relaxed">
                I agree to the terms and conditions, privacy policy, and understand that the
                session fee is non-refundable within 24 hours of the scheduled appointment.
              </Label>
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button type="submit" className="flex-1" size="lg">
              Complete Registration
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setFormData({
                  FirstName: "",
                  LastName: "",
                  Email: "",
                  Phone: "",
                  DateofBirth: undefined,
                  Grade: "",
                  College: "",
                  FieldOfInterest: "",
                  CareerGoal: "",
                  Notes: "",
                  Terms: "",
                  PaymentID: "",
                });
                setPaymentCompleted(false);
                setTermsAccepted(false);
              }}
            >
              Clear Form
            </Button>
          </div>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Need help? Contact us at counseling@careerforward.com or call (555) 123-4567
        </p>
      </div>
    </div>
  );
}

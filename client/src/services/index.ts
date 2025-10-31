import axios from "axios";


const validateFormData = (formData: any): string | null => {
  if (!formData.FirstName) return "First Name is required.";
  if (!formData.LastName) return "Last Name is required.";
  if (!formData.Phone) return "Phone Number is required.";
  if (!formData.DateofBirth) return "Date of Birth is required.";
  if (!formData.Grade) return "Grade is required.";
  if (!formData.College) return "College Name is required.";
  if (!formData.FieldOfInterest) return "Field of Interest is required.";
  if (!formData.CareerGoal) return "Career Goal is required.";
  if (!formData.PaymentID) return "Payment Not Completed.";
  if (!formData.Terms) return "You must accept the terms and conditions.";
  return null; // No errors
};

const callCreateCandidate = async (formData: any) => {
  console.log("Form Data in service:", formData);
  const validationError = validateFormData(formData);
  if (validationError) {
    alert(validationError); // Show an alert with the validation error
    // return; // Stop further execution
    throw new Error();
  }

  try {
    const response = await axios.post(
      "http://localhost:5000/api/candidateRoute/candidate-details",
      formData, // Axios automatically stringifies the body
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data; // Axios automatically parses JSON responses
  } catch (error: any) {
    const errorMessage = error.response?.data?.message;
    // Log the error for debugging
    console.error("Error in callCreateCandidate:", error.response.data.error|| error.message);
    alert((error.response?.data?.error || error.message));
    // Throw a custom error message
    throw new Error(errorMessage || "Failed to submit candidate details");
  }
};
const callhandlePaymentChange = async (amount: any, formData: any, setFormData: (data: any) => void, setPaymentCompleted: (data: any) => void) => {
  try {
    // Call your backend to create an order
    console.log("Amount sent to backend:", amount);
    const response = await axios.post(
      "http://localhost:5000/api/paymentRoute/process-payment",
      { amount } // Send amount in the request body
    );

    const data = await response.data;

    if (!data) {
      throw new Error(data.message || "Failed to create payment order");
    }

    // Define the Razorpay response type
    type RazorpayResponse = {
      razorpay_payment_id: string;
      razorpay_order_id: string;
      razorpay_signature: string;
    };

    // Open Razorpay payment modal
    const options = {
      key: import.meta.env.VITE_KEY_ID, // Replace with your Razorpay key_id
      amount: import.meta.env.VITE_PAYMENT_AMOUNT,
      currency: "INR",
      name: "Career Counseling",
      description: "Payment for counseling session",
      order_id: data.id, // Order ID from backend
      callback_url: "http://localhost:5000/api/paymentRoute/verify-payment",
      handler: function (response: RazorpayResponse) {
        console.log("Payment successful:", response);

        // Update formData with razorpay_payment_id
        setFormData((prev: any) => ({
          ...prev,
          PaymentID: response.razorpay_payment_id,
        }));
        setPaymentCompleted(true);
        alert("Payment successful!");
      },
      prefill: {
        name: formData.FirstName + " " + formData.LastName,
        email: formData.Email,
        contact: formData.Phone,
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
    console.log("Razorpay options:", options);
  } catch (error) {
    console.error("Error processing payment:", error);
    alert("An error occurred while processing the payment. Please try again.");
  }
};
const callCandidateDetails = async () => {
  try {
    const response = await axios.get("http://localhost:5000/api/candidateRoute/total-candidate",{
      headers: {
        "Content-Type": "application/json",},
    });
    return response.data; // Axios automatically parses JSON responses
  }catch (error: any) {
    const errorMessage = error.response?.data?.message;
    console.error("Error in callCandidateDetails:", errorMessage || error.message);
  }};

export { callCreateCandidate, callhandlePaymentChange, callCandidateDetails };
import { useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
  const [params] = useSearchParams();

  useEffect(() => {
    const verifyPayment = async () => {
      const amt = params.get("amt");
      const refId = params.get("refId");
      const oid = params.get("oid");

      try {
        const res = await axios.post("http://localhost:5000/api/verify-payment", {
          amt,
          refId,
          oid,
        });

        if (res.data.success) {
          alert("Payment Verified Successfully!");
        } else {
          alert("Payment Verification Failed");
        }
      } catch (err) {
        alert("Error verifying payment");
      }
    };

    verifyPayment();
  }, [params]);

  return <h2>Verifying Payment...</h2>;
};

export default PaymentSuccess;

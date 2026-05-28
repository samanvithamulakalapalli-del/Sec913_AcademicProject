import { useNavigate } from "react-router-dom";
import { useRegistration } from "../context/RegistrationContext";
import { submitForm } from "../utils/validation";

function Review() {
  let navigate = useNavigate();
  let reg = useRegistration();

  function handleBack() {
    reg.previousStep();
    navigate("/step-3");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    reg.setSubmitting(true);
    
    
    try {
      let result = await submitForm(reg.data);

      alert(result.message + "\nID: " + result.id);

      reg.resetWorkflow();
      navigate("/step-1");
    } catch (error) {
      alert(error.message);
    } finally {
      reg.setSubmitting(false);
    }
  }

  let data = reg.data;
  let prefs = data.preferences.length > 0 ? data.preferences.join(", ") : "None";

  return (
    <div className="step-container">
      <h2>Review & Submit</h2>
      
      <div className="mx-auto mt-6 mb-6 max-w-3xl overflow-hidden rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 text-slate-800 shadow-xl shadow-cyan-400/30 backdrop-blur-md">
        <div className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 px-6 py-5 shadow-lg shadow-cyan-500/50">
          <h3 className="text-2xl font-bold text-white">Review your details</h3>
          <p className="mt-1 text-sm text-cyan-100">Confirm everything is correct before submitting.</p>
        </div>

        <div className="space-y-6 px-6 py-5">
          <section className="rounded-xl border border-cyan-300/30 p-5 bg-gradient-to-br from-cyan-400/10 via-cyan-500/5 to-cyan-600/5 shadow-lg shadow-cyan-300/20 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-400/30 backdrop-blur-sm">
            <h4 className="text-xl font-bold text-cyan-300">Personal Information</h4>
            <p className="mt-1 text-sm text-cyan-200">Review and validate your name, email, and date of birth.</p>
            <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              <div className="flex flex-col gap-1 rounded-lg bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 p-3 border border-cyan-300/20"><span className="font-medium text-cyan-300">Name</span><span className="text-slate-900">{data.firstName} {data.lastName}</span></div>
              <div className="flex flex-col gap-1 rounded-lg bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 p-3 border border-cyan-300/20"><span className="font-medium text-cyan-300">Email</span><span className="text-slate-900">{data.email}</span></div>
              <div className="flex flex-col gap-1 rounded-lg bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 p-3 sm:col-span-2 border border-cyan-300/20"><span className="font-medium text-cyan-300">Date of Birth</span><span className="text-slate-900">{data.dateOfBirth}</span></div>
            </div>
          </section>

          <section className="rounded-xl border border-cyan-300/30 p-5 bg-gradient-to-br from-cyan-400/10 via-cyan-500/5 to-cyan-600/5 shadow-lg shadow-cyan-300/20 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-400/30 backdrop-blur-sm">
            <h4 className="text-xl font-bold text-cyan-300">Contact Information</h4>
            <p className="mt-1 text-sm text-cyan-200">Confirm your phone, full address, and location details.</p>
            <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              <div className="flex flex-col gap-1 rounded-lg bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 p-3 border border-cyan-300/20"><span className="font-medium text-cyan-300">Phone</span><span className="text-slate-900">{data.phone}</span></div>
              <div className="flex flex-col gap-1 rounded-lg bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 p-3 sm:col-span-2 border border-cyan-300/20"><span className="font-medium text-cyan-300">Address</span><span className="text-slate-900">{data.address}</span></div>
              <div className="flex flex-col gap-1 rounded-lg bg-gradient-to-br from-cyan-400/10 to-cyan-500/10 p-3 sm:col-span-2 border border-cyan-300/20"><span className="font-medium text-cyan-300">City / State / Zip</span><span className="text-slate-900">{data.city}, {data.state}, {data.zipCode}</span></div>
            </div>
          </section>

          <section className="rounded-xl border border-cyan-300/30 p-5 bg-gradient-to-br from-cyan-400/10 via-cyan-500/5 to-cyan-600/5 shadow-lg shadow-cyan-300/20 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-400/30 backdrop-blur-sm">
            <h4 className="text-xl font-bold text-cyan-300">Preferences</h4>
            <p className="mt-1 text-sm text-cyan-200">Check the selected preferences that you chose in the previous steps.</p>
            <div className="mt-4 text-sm font-medium text-cyan-300">Interests</div>
            <div className="mt-2 rounded-xl bg-gradient-to-r from-cyan-400/10 to-cyan-500/10 p-3 text-slate-900 ring-1 ring-cyan-300/30">{prefs}</div>
          </section>
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="flex-1 py-3 px-8 bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white font-semibold rounded-lg uppercase tracking-wider shadow-lg shadow-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/70 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed border border-cyan-300/30"
          onClick={handleBack}
          disabled={reg.submitting}
        >
          Back
        </button>
        <button
          type="button"
          className="flex-1 py-3 px-8 bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white font-semibold rounded-lg uppercase tracking-wider shadow-lg shadow-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/70 hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed border border-cyan-300/30"
          onClick={handleSubmit}
          disabled={reg.submitting}
        >
          {reg.submitting ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
}

export default Review;

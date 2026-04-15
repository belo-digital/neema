import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  CreditCard,
  Smartphone } from
'lucide-react';
interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}
type Stage =
'Playgroup' |
'PP1' |
'PP2' |
'Grade 1' |
'Grade 2' |
'Grade 3' |
'Grade 4' |
'Grade 5' |
'Grade 6' |
'Grade 7' |
'Grade 8' |
'Grade 9' |
'';
const STAGE_FEES: Record<string, number> = {
  Playgroup: 15000,
  PP1: 18000,
  PP2: 18000,
  'Grade 1': 22000,
  'Grade 2': 22000,
  'Grade 3': 22000,
  'Grade 4': 25000,
  'Grade 5': 25000,
  'Grade 6': 25000,
  'Grade 7': 30000,
  'Grade 8': 30000,
  'Grade 9': 30000
};
const APPLICATION_FEE = 1000;
export function EnrollmentModal({ isOpen, onClose }: EnrollmentModalProps) {
  const [step, setStep] = useState(1);
  const [showSecondParent, setShowSecondParent] = useState(false);
  // Form Data
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    surname: '',
    dob: '',
    stage: '' as Stage,
    parent1Name: '',
    parent1Id: '',
    parent1Phone: '',
    parent1Email: '',
    parent2Name: '',
    parent2Id: '',
    parent2Phone: '',
    parent2Email: ''
  });
  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'manual'>(
    'mpesa'
  );
  const [mpesaPhone, setMpesaPhone] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<
    'idle' | 'sending' | 'waiting' | 'verifying' | 'success'>(
    'idle');
  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setPaymentStatus('idle');
      setPaymentMethod('mpesa');
      setMpesaPhone('');
      // Keep form data or reset it? Let's keep it for better UX if they accidentally close
    }
  }, [isOpen]);
  if (!isOpen) return null;
  const handleInputChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
  {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation is handled by required attributes on inputs
    setStep(2);
  };
  const handlePayment = () => {
    if (paymentMethod === 'mpesa') {
      if (!mpesaPhone) return;
      setPaymentStatus('sending');
      setTimeout(() => {
        setPaymentStatus('waiting');
        setTimeout(() => {
          setPaymentStatus('success');
        }, 2000);
      }, 3000);
    } else {
      setPaymentStatus('verifying');
      setTimeout(() => {
        setPaymentStatus('success');
      }, 3000);
    }
  };
  const termFee = formData.stage ? STAGE_FEES[formData.stage] : 0;
  const totalFee = termFee + APPLICATION_FEE;
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0
    }).format(amount);
  };
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 20
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
          y: 20
        }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-primary text-white p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors">
            
            <X className="w-6 h-6" />
          </button>

          <h2 className="text-2xl font-heading font-bold mb-6 pr-8">
            {step === 1 && 'Enroll at Neema Asubwe Academy'}
            {step === 2 && 'Fee Summary'}
            {step === 3 && paymentStatus === 'success' ?
            'Application Complete' :
            step === 3 ?
            'Complete Payment' :
            ''}
          </h2>

          {/* Step Indicator */}
          <div className="flex items-center justify-between relative max-w-xs mx-auto">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/20 rounded-full z-0" />
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-secondary rounded-full z-0 transition-all duration-500"
              style={{
                width: `${(step - 1) / 2 * 100}%`
              }} />
            

            {[1, 2, 3].map((i) =>
            <div
              key={i}
              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${step >= i ? 'bg-secondary text-primary' : 'bg-primary border-2 border-white/30 text-white/50'}`}>
              
                {step > i ? <CheckCircle className="w-5 h-5" /> : i}
              </div>
            )}
          </div>
          <div className="flex justify-between max-w-xs mx-auto mt-2 text-xs font-semibold text-white/70 px-1">
            <span>Details</span>
            <span>Summary</span>
            <span>Payment</span>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto flex-grow custom-scrollbar">
          <AnimatePresence mode="wait" custom={step}>
            {/* STEP 1: DETAILS */}
            {step === 1 &&
            <motion.form
              key="step1"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.3
              }}
              onSubmit={handleNextStep1}
              className="space-y-8">
              
                {/* Student Details */}
                <section>
                  <h3 className="text-lg font-bold text-primary mb-4 border-b border-blue-100 pb-2">
                    Student Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        First Name *
                      </label>
                      <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        Middle Name
                      </label>
                      <input
                      type="text"
                      name="middleName"
                      value={formData.middleName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        Surname *
                      </label>
                      <input
                      type="text"
                      name="surname"
                      required
                      value={formData.surname}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        Date of Birth *
                      </label>
                      <input
                      type="date"
                      name="dob"
                      required
                      value={formData.dob}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        Class/Stage to Join *
                      </label>
                      <select
                      name="stage"
                      required
                      value={formData.stage}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all appearance-none">
                      
                        <option value="" disabled>
                          Select a stage...
                        </option>
                        {Object.keys(STAGE_FEES).map((stage) =>
                      <option key={stage} value={stage}>
                            {stage}
                          </option>
                      )}
                      </select>
                    </div>
                  </div>
                </section>

                {/* Parent 1 Details */}
                <section>
                  <h3 className="text-lg font-bold text-primary mb-4 border-b border-blue-100 pb-2">
                    Parent/Guardian 1 Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        Full Name *
                      </label>
                      <input
                      type="text"
                      name="parent1Name"
                      required
                      value={formData.parent1Name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        ID Number *
                      </label>
                      <input
                      type="text"
                      name="parent1Id"
                      required
                      value={formData.parent1Id}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        Phone Number *
                      </label>
                      <input
                      type="tel"
                      name="parent1Phone"
                      required
                      placeholder="+254..."
                      value={formData.parent1Phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-body/80 mb-1">
                        Email
                      </label>
                      <input
                      type="email"
                      name="parent1Email"
                      value={formData.parent1Email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                    
                    </div>
                  </div>
                </section>

                {/* Parent 2 Details Toggle */}
                <section>
                  {!showSecondParent ?
                <button
                  type="button"
                  onClick={() => setShowSecondParent(true)}
                  className="text-primary font-bold text-sm hover:text-secondary transition-colors flex items-center gap-1">
                  
                      + Add Second Parent/Guardian
                    </button> :

                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0
                  }}
                  animate={{
                    opacity: 1,
                    height: 'auto'
                  }}>
                  
                      <div className="flex justify-between items-center mb-4 border-b border-blue-100 pb-2">
                        <h3 className="text-lg font-bold text-primary">
                          Parent/Guardian 2 Details
                        </h3>
                        <button
                      type="button"
                      onClick={() => setShowSecondParent(false)}
                      className="text-red-500 text-sm font-bold hover:underline">
                      
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-bold text-body/80 mb-1">
                            Full Name
                          </label>
                          <input
                        type="text"
                        name="parent2Name"
                        value={formData.parent2Name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                      
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-body/80 mb-1">
                            ID Number
                          </label>
                          <input
                        type="text"
                        name="parent2Id"
                        value={formData.parent2Id}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                      
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-body/80 mb-1">
                            Phone Number
                          </label>
                          <input
                        type="tel"
                        name="parent2Phone"
                        placeholder="+254..."
                        value={formData.parent2Phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                      
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-body/80 mb-1">
                            Email
                          </label>
                          <input
                        type="email"
                        name="parent2Email"
                        value={formData.parent2Email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                      
                        </div>
                      </div>
                    </motion.div>
                }
                </section>

                <div className="pt-4 flex justify-end">
                  <button
                  type="submit"
                  className="bg-coral text-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all flex items-center gap-2 shadow-md">
                  
                    Next Step <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.form>
            }

            {/* STEP 2: FEE SUMMARY */}
            {step === 2 &&
            <motion.div
              key="step2"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.3
              }}
              className="space-y-6 py-4">
              
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    Application for {formData.stage}
                  </h3>
                  <p className="text-body/70">
                    Student: {formData.firstName} {formData.surname}
                  </p>
                </div>

                <div className="bg-soft-bg rounded-2xl p-6 border border-blue-100">
                  <h4 className="font-bold text-primary mb-4 border-b border-blue-200 pb-2">
                    Fee Breakdown
                  </h4>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-body/80">
                        Term Fee ({formData.stage})
                      </span>
                      <span className="font-semibold">
                        {formatCurrency(termFee)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-body/80">
                        Application Fee (Non-refundable)
                      </span>
                      <span className="font-semibold">
                        {formatCurrency(APPLICATION_FEE)}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-blue-200">
                    <span className="font-bold text-lg text-primary">
                      Total Due Now
                    </span>
                    <span className="font-bold text-2xl text-coral">
                      {formatCurrency(totalFee)}
                    </span>
                  </div>
                </div>

                <div className="bg-blue-50 text-primary/80 p-4 rounded-xl text-sm flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 shrink-0 text-secondary mt-0.5" />
                  <p>
                    By proceeding, you agree to pay the application and term
                    fees. The application fee is non-refundable.
                  </p>
                </div>

                <div className="pt-6 flex justify-between items-center">
                  <button
                  onClick={() => setStep(1)}
                  className="text-primary font-bold px-6 py-3 rounded-full hover:bg-soft-bg transition-all flex items-center gap-2 border-2 border-transparent hover:border-blue-100">
                  
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                  <button
                  onClick={() => setStep(3)}
                  className="bg-coral text-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all flex items-center gap-2 shadow-md">
                  
                    Pay & Apply <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            }

            {/* STEP 3: PAYMENT */}
            {step === 3 &&
            <motion.div
              key="step3"
              custom={1}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.3
              }}
              className="py-4">
              
                {paymentStatus === 'success' ?
              <div className="text-center py-12">
                    <motion.div
                  initial={{
                    scale: 0
                  }}
                  animate={{
                    scale: 1
                  }}
                  transition={{
                    type: 'spring',
                    bounce: 0.5
                  }}
                  className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  
                      <CheckCircle className="w-12 h-12 text-green-500" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-primary mb-4">
                      Application Submitted Successfully!
                    </h3>
                    <p className="text-body/70 mb-8 max-w-md mx-auto">
                      Your application for {formData.firstName} has been
                      received along with the payment of{' '}
                      {formatCurrency(totalFee)}. We will contact you within 48
                      hours with the next steps.
                    </p>
                    <button
                  onClick={onClose}
                  className="bg-primary text-white px-10 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-md">
                  
                      Close
                    </button>
                  </div> :

              <div className="space-y-6">
                    <div className="flex gap-2 p-1 bg-soft-bg rounded-xl mb-6">
                      <button
                    onClick={() => setPaymentMethod('mpesa')}
                    className={`flex-1 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${paymentMethod === 'mpesa' ? 'bg-white text-primary shadow-sm' : 'text-body/60 hover:text-primary'}`}>
                    
                        <Smartphone className="w-4 h-4" /> M-Pesa STK Push
                      </button>
                      <button
                    onClick={() => setPaymentMethod('manual')}
                    className={`flex-1 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${paymentMethod === 'manual' ? 'bg-white text-primary shadow-sm' : 'text-body/60 hover:text-primary'}`}>
                    
                        <CreditCard className="w-4 h-4" /> Manual Paybill
                      </button>
                    </div>

                    <div className="bg-white border-2 border-blue-50 rounded-2xl p-6 min-h-[250px] flex flex-col justify-center">
                      {paymentMethod === 'mpesa' ?
                  <div className="space-y-4">
                          <div className="text-center mb-6">
                            <p className="text-body/70 mb-2">Amount to pay:</p>
                            <p className="text-3xl font-bold text-primary">
                              {formatCurrency(totalFee)}
                            </p>
                          </div>

                          {paymentStatus === 'idle' &&
                    <>
                              <div>
                                <label className="block text-sm font-bold text-body/80 mb-1">
                                  M-Pesa Phone Number
                                </label>
                                <input
                          type="tel"
                          placeholder="+254 7XX XXX XXX"
                          value={mpesaPhone}
                          onChange={(e) =>
                          setMpesaPhone(e.target.value)
                          }
                          className="w-full px-4 py-3 rounded-xl border border-blue-100 bg-soft-bg/50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-center text-lg tracking-wider" />
                        
                              </div>
                              <button
                        onClick={handlePayment}
                        disabled={!mpesaPhone}
                        className="w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4">
                        
                                Send Payment Request
                              </button>
                            </>
                    }

                          {paymentStatus === 'sending' &&
                    <div className="text-center py-8 space-y-4">
                              <div className="w-10 h-10 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"></div>
                              <p className="font-bold text-primary">
                                Sending payment request to your phone...
                              </p>
                              <p className="text-sm text-body/60">
                                Please check your phone and enter your M-Pesa
                                PIN.
                              </p>
                            </div>
                    }

                          {paymentStatus === 'waiting' &&
                    <div className="text-center py-8 space-y-4">
                              <div className="w-10 h-10 border-4 border-secondary/30 border-t-secondary rounded-full animate-spin mx-auto"></div>
                              <p className="font-bold text-primary">
                                Waiting for confirmation...
                              </p>
                              <p className="text-sm text-body/60">
                                This may take a few moments.
                              </p>
                            </div>
                    }
                        </div> :

                  <div className="space-y-6">
                          <div className="bg-soft-bg p-6 rounded-xl text-center">
                            <p className="text-sm text-body/70 mb-4">
                              Go to M-Pesa menu and use these details:
                            </p>
                            <div className="space-y-3">
                              <div className="flex justify-between items-center border-b border-blue-200/50 pb-2">
                                <span className="text-body/60">
                                  Paybill Number
                                </span>
                                <span className="font-bold text-lg tracking-wider text-primary">
                                  123456
                                </span>
                              </div>
                              <div className="flex justify-between items-center border-b border-blue-200/50 pb-2">
                                <span className="text-body/60">
                                  Account Number
                                </span>
                                <span className="font-bold text-lg tracking-wider text-primary">
                                  NEEMA-
                                  {formData.surname.toUpperCase() || 'STUDENT'}
                                </span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-body/60">Amount</span>
                                <span className="font-bold text-lg text-coral">
                                  {formatCurrency(totalFee)}
                                </span>
                              </div>
                            </div>
                          </div>

                          {paymentStatus === 'idle' ?
                    <div className="space-y-4 text-center">
                              <p className="text-sm text-body/80 italic">
                                After making the payment, click Verify below.
                              </p>
                              <button
                        onClick={handlePayment}
                        className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all">
                        
                                Verify Payment
                              </button>
                            </div> :

                    <div className="text-center py-4 space-y-4">
                              <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto"></div>
                              <p className="font-bold text-primary">
                                Verifying payment...
                              </p>
                            </div>
                    }
                        </div>
                  }
                    </div>

                    {paymentStatus === 'idle' &&
                <div className="pt-2">
                        <button
                    onClick={() => setStep(2)}
                    className="text-primary font-bold px-6 py-3 rounded-full hover:bg-soft-bg transition-all flex items-center gap-2 border-2 border-transparent hover:border-blue-100">
                    
                          <ChevronLeft className="w-5 h-5" /> Back to Summary
                        </button>
                      </div>
                }
                  </div>
              }
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </motion.div>
    </div>);

}
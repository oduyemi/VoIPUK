import { useState } from "react"
import { useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FreeTrialFormData } from "@/components/page-sections/voip/VoIPWizard";
import { DESTINATION_TYPES, AREA_CODES } from "@/components/page-sections/locations/location-data";
import useUser from "@/hooks/use-user";
import { PackagePlans } from "@/components/page-sections/plan/Packages";
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from "next/image";
import Icon from "@/images/list-todo.png";
import Vector from "@/images/Vector.png";
import { Plus } from 'lucide-react';
import { Minus } from 'lucide-react';
import Flag from "@/images/flag.png";
import { ChevronUp, ChevronDown } from "lucide-react";
import { X } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

interface ReviewStepProps {
  onBack: () => void;
  onComplete: () => void;
  currentStep: number;
  totalSteps: number;
  isTrial?: boolean;
  actionText?: string;
  pricing: {
    subtotal: number;
    vat: number;
    total: number;
    basePrice: number;
    additionalNumbersCost: number;
    extensionsCount: number;
    numbersCount: number;
  };
}

const PAID_LABEL_COLOR = "#FF7F33";

export function ReviewStep({
  onBack,
  onComplete,
  pricing,
}: ReviewStepProps) {
  const { getValues } = useFormContext<FreeTrialFormData>();
  const formData = getValues();
  const { user } = useUser();

  const getPlanDetails = (planId: string) =>
    PackagePlans.find((plan) => plan.id.toLowerCase() === planId.toLowerCase());

  const getDestinationTypeLabel = (value: string) =>
    DESTINATION_TYPES.find((t) => t.value === value)?.label || value;

  const getAreaCodeLabel = (value: string) =>
    AREA_CODES.find((a) => a.value === value)?.label || value;

  const companyAddress = user?.tenantAddress ?? "";
  const companyName = user?.tenantName ?? "";
  const phone = user?.phone ?? "";
  const country =  user?.country ?? "";
  const state = user?.state ?? "";
  const zipcode = user?.zipcode ?? ""; 
  const town = user?.town ?? ""; 

  const planDetails = formData.planDetails || getPlanDetails(formData.plan);
  const basePricePerExtension = (planDetails?.price ?? 0);

    const planName = planDetails?.name || "Unknown Plan";
  const selectedDeviceLabel = formData.deviceType === "softphone" ? "Softphone App" : "Hard Phone";

  const handleComplete = () => {
localStorage.setItem(
    "voipFormData",
    JSON.stringify({ 
      ...formData, 
      subtotal: pricing.subtotal, 
      vat: pricing.vat, 
      total: pricing.total,
      additionalNumbersCost: pricing.additionalNumbersCost,
      extensionsCount: pricing.extensionsCount,
      numbersCount: pricing.numbersCount,
      planId: formData.plan,
      planName: planName
    })
  );
    onComplete?.();
  };

  const { setValue, watch } = useFormContext<FreeTrialFormData>();
  
  const handleExtensionChange = (count: number) => {
    setValue("extensionsCount", count);
  };

  const [showDetails, setShowDetails] = useState(true);
  const [showAmount, setShowAmount] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handlePlanSelect = (planId: string) => {
    const selectedPlan = PackagePlans.find((p) => p.id === planId);
    if (selectedPlan) {
      setValue("plan", selectedPlan.id);
      setValue("planDetails", selectedPlan);
      setShowDropdown(false);
    }
  };

  const selectedNumbers: string[] = watch("numbers") || [];

  const [showModal, setShowModal] = useState(false);

  const availableNumbers = [
    "2038839829","2038839828","2038131462",
    "2039183173","2038834530","2038834531",
    "2038834532","2038834534","2038834535",
    "2038834536","2038834537","2038834538",
    "2038834539","2038837080","2038837081",
    "2038837082","2038837083","2038837084",
    "2038837085","2038837086","2038837087",
    "2038837088","2038837089","2038837090",
    "2038837091","2038827092","2038827093",
    "2038827094","2038827095","2038837097",
    "2038837098","2038837099","2035821292",
    "2038131435","2033557736","2039251593",
    "2039303446","2034681146","2038839320",
    "2038839321","2038839322","2038839323",
    "2038839324","2038839826","2038839827",
    "2038839497","2038839498","2038839499",
  ];

  const handleCheck = (number: string, checked: boolean) => {
    if (checked) {
      setValue("numbers", [...selectedNumbers, number]);
    } else {
      setValue("numbers", selectedNumbers.filter((n) => n !== number));
    }
  };

  const NumberTile = ({ number }: { number: string }) => {
    const checked = selectedNumbers.includes(number);
    const isFirstSelection = selectedNumbers.length === 0;
    const isFree = checked || isFirstSelection;
    return (
      <div 
        className="flex flex-col items-center bg-gray-100 rounded-md p-2 shadow-sm text-center"
        style={{ minHeight: "48px", border: checked ? `1px solid ${PAID_LABEL_COLOR}` : "none" }}
      >
        <span className="text-sm font-semibold flex-1 text-left">{number}</span>
        <div className="text-xs mt-1" style={{ color: PAID_LABEL_COLOR, fontWeight: isFree ? "normal" : "bold" }}>
          {isFree ? "Included in plan" : "add line for £1.50"}
        </div>
        <Checkbox
          id={`chk-${number}`}
          checked={checked}
          onCheckedChange={(val) => handleCheck(number, !!val)}
          className="mt-1"
        />
      </div>
    );
  };

  return (
    <div className="w-full pb-12 mt-[-20px] sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-6">
        {/* LEFT: Review Card */}
        <section className="bg-gray-50 p-4 rounded-2xl flex flex-col gap-4 sm:p-6">
          <div className="">
            <Button onClick={onBack} variant="outline" className="px-2 py-2 font-bold bg-#E5E5E5 text-sm">
              <ArrowLeft />
              Back
            </Button>
          </div>
          
          <div className="flex flex-col items-start border-t border-b border-gray-300 py-4">
            <div className="flex justify-center items-center">
              <Image
                src={Icon}
                alt="icon"
                className="w-9 h-9 mr-1 mb-1 rounded-full"
              />
              <h2 className="text-2xl font-semibold text-[#43464C] border-none sm: text-3xl">
                Review Your Order
              </h2>
            </div>

            <span className="text-sm text-gray-500">
              Please review your selections before completing your order
            </span>
          </div>

          {/* Subscription Plan Details (Card) */}
          <div className="rounded-md border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <span className="flex text-xs font-semibold text-[#010156] bg-gray-100 px-3 py-1 rounded-full">
                <Image
                  src={Vector}
                  alt="icon"
                  className="w-2 h-2 mr-1 mt-1 rounded-full"
                />
                Subscription Plan Details
              </span>
            </div>

           <div className="grid grid-cols-3 gap-4 text-sm mb-4 rounded sm:grid-cols-2">
               <div className="col-span-2 flex flex-col items-left justify-start relative sm:col-span-1">
                <span className="text-gray-600 font-medium text-sm text-[#717171]">
                  Selected Plan
                </span>

                <span className="font-semibold border rounded-lg p-1 pl-3 flex justify-between items-center cursor-pointer"
                      onClick={() => setShowDropdown(!showDropdown)}>
                  {planName} £{basePricePerExtension.toFixed(2)}
                  <Button variant="link" className="text-[#FF7F33] underline pr-1">
                    Change {showDropdown ? <ChevronUp /> : <ChevronDown />}
                  </Button>
                </span>

                {/* Dropdown */}
                {showDropdown && (
                  <div className="absolute mt-1 bg-white border rounded-md shadow-lg w-full z-50">
                    {PackagePlans.map((plan) => (
                      <div
                        key={plan.id}
                        className="p-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => handlePlanSelect(plan.id)}
                      >
                        {plan.name} £{plan.price.toFixed(2)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className=" col-span-1 flex flex-col items-left justify-start">
                <span className="text-gray-600 font-medium text-sm text-[#717171]">Billing Cycle</span>
                <span className="font-semibold border rounded-lg p-1 pl-4 flex justify-between items-center">Monthly
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex flex-col items-left justify-start">
                <span className="text-gray-600 font-medium text-sm text-[#717171]">Number of Users Selected</span>
                <span className="font-semibold border rounded-lg p-2 pl-4 pr-4 flex justify-between items-center text-xl">{pricing.extensionsCount}
                  <span className="flex gap-3">
                    <Button
                      className="ml-2 border-[#010156] p-0.5 w-7 h-7"
                      variant="outline"
                      size="icon"
                      onClick={() => handleExtensionChange(Math.max(1, pricing.extensionsCount - 1))}
                      disabled={pricing.extensionsCount <= 1}
                    >
                      <Minus />
                    </Button>

                    <Button
                      className="ml-2 border-[#010156] w-7 h-7"
                      variant="outline"
                      size="icon"
                      onClick={() => handleExtensionChange(pricing.extensionsCount + 1)}
                    >
                      <Plus size={24} />
                    </Button>
                  </span>
                </span>
              </div>
              <div className="flex flex-col items-left justify-start">
                <span className="text-gray-600 font-medium text-sm text-[#717171]">Phone Numbers Selected</span>
                <span className="font-semibold border rounded-lg p-1 pl-4 flex justify-between items-center text-xl">{pricing.numbersCount}
                  <Button 
                    variant="link" 
                    className="text-[#FF7F33] underline"
                    onClick={() => setShowModal(true)}
                  >
                    + Add More
                  </Button>
                </span>
              </div>

              {/* Modal */}
              {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                  <div className="bg-white rounded-2xl p-6 w-11/12 md:w-2/3 lg:w-1/2 max-h-[80vh] overflow-y-auto relative">
                    {/* Close Button */}
                    <button
                      onClick={() => setShowModal(false)}
                      className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                    >
                      <X size={24} />
                    </button>

                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Select Extra Phone Numbers</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {availableNumbers.map((num) => (
                        <NumberTile key={num} number={num} />
                      ))}
                    </div>

                    <div className="mt-4 text-sm text-gray-700 text-center">
                      {selectedNumbers.length > 1
                        ? `Total additional monthly cost: £${pricing.additionalNumbersCost.toFixed(2)}`
                        : "First number is included in your plan. Additional numbers cost £1.50 each."}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Selected Number Details Card */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <h3 className="font-medium text-sm text-[#717171]">Selected Number Details</h3>
                           
              {/* Toggle Button */}
              <Button
                type="button"
                onClick={() => setShowDetails(!showDetails)}
                className="flex items-center gap-1 h-auto text-[#FF7F33] p-0 underline bg-transparent hover:bg-transparent hover:text-[#FF7F33] shadow-none focus:ring-0"
              >
                {showDetails ? "Hide details" : "Show details"}
                {showDetails ? (
                  <ChevronUp className="text-orange-500" />
                ) : (
                  <ChevronDown className="text-orange-500" />
                )}
              </Button>
            </div>
           
            <div className="bg-gray-50 rounded-lg bg-[#F3F3F3]">
              <div className="flex justify-between items-center">
                <div className="flex flex-wrap gap-2">
                  {formData.numbers && formData.numbers.length > 0 ? (
                    formData.numbers.map((number, index) => (
                      <span
                        key={index}
                        className="font-semibold text-[#010156] bg-white rounded-2xl px-2 py-1"
                      >
                        {number}
                      </span>
                    ))
                  ) : (
                    <span className="font-semibold text-[#010156] bg-white rounded-2xl px-2 py-1">
                      No number selected
                    </span>
                  )}
                </div>
              </div>

              {/* Details Section (toggles) */}
              {showDetails && (
                <div className="flex gap-1 text-sm mt-2 sm:gap-4">
                  <div>
                    <span className="flex bg-white rounded-2xl py-1 font-semibold text-[#717171]">
                      <Image
                        src={Flag}
                        alt="UK Flag"
                        className="w-5 h-5 ml-2 rounded-full"
                      />
                       <span className="hidden sm:inline px-2">United Kingdom</span>
                    </span>
                  </div>
                  <div>
                    <span className="ml-2 flex bg-white rounded-2xl px-2 py-1 font-semibold text-[#717171]">
                      {getDestinationTypeLabel(formData.destinationType)}
                    </span>
                  </div>
                  <div>
                    <span className="ml-2 flex bg-white rounded-2xl px-2 py-1 font-semibold text-[#717171]">
                      {formData.areaCode === "0203"
                        ? "London City"
                        : formData.areaCode === "0161"
                        ? "Manchester"
                        : formData.areaCode === "0121"
                        ? "Birmingham"
                        : formData.areaCode === "0113"
                        ? "Leeds"
                        : formData.areaCode === "0141"
                        ? "Glasgow"
                        : "Unknown"}
                    </span>
                  </div>
                  <div>
                    <span className="ml-2 flex bg-white rounded-2xl px-2 py-1 font-semibold text-[#717171]">
                      {getAreaCodeLabel(formData.areaCode)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Selected Device */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex flex-col items-left justify-start">
              <span className="text-gray-600 font-medium text-sm text-[#717171]">Selected Device</span>
              <span className="font-semibold border rounded-lg p-1 pl-4 flex justify-between items-center text-[#010156]">{selectedDeviceLabel} 
                <Button variant="link" className="text-[#FF7F33] underline"></Button>
              </span>
            </div>
            <div className="flex flex-col items-left justify-start">
              <span className="text-gray-600 font-medium text-sm text-[#717171]">Value Added Tax (VAT)</span>
              <span className="font-semibold border rounded-lg p-1 pl-4 flex justify-between items-center text-[#010156]">
                {showAmount ? `£${pricing.vat.toFixed(2)}` : "20%"}
                <Button
                variant="link"
                className="text-[#FF7F33] underline"
                onClick={() => setShowAmount(!showAmount)}
              >
                {showAmount ? (
                  <>
                    <span className="hidden sm:inline">See Percentage</span>
                    <span className="inline sm:hidden">See %</span>
                  </>
                ) : (
                  <span>See Amount</span>
                )}
              </Button>

              </span>
            </div>
          </div>
          
          {/* Actions */}
          <div className="grid grid-col-1">
            <Button onClick={handleComplete} className="p-6 font-semibold text-md rounded-lg">
              Proceed
              <ArrowRight size={32}/>
            </Button>
          </div>
        </section>

        {/* RIGHT: User Profile Card */}
        <aside className="rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <span className="flex text-xs font-semibold text-[#010156] bg-gray-100 px-3 py-1 rounded-full">
              <Image
                src={Vector}
                alt="icon"
                className="w-2 h-2 mr-1 mt-1 rounded-full"
              />
              User Profile
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col items-left justify-start">
              <span className="text-gray-600 font-medium text-sm text-[#717171] pb-1">Company Name</span>
              <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] text-[#717171]">
                <p className={`font-medium ${!companyName ? "opacity-10" : ""}`}>
                  {companyName || "N/A"}
                </p>
                <Button variant="link" className="text-[#FF7F33] underline"></Button>
              </span>
            </div>

            <div className="flex flex-col items-left justify-start mt-3">
              <span className="text-gray-600 font-medium text-sm text-[#717171] pb-1">Phone Number</span>
              <div className="flex flex-cols gap-2">
                <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] text-[#717171] gap-2">
                  <Image
                    src={Flag}
                    alt="icon"
                    className="w-7 h-7 mr-1 mb-1 rounded-full"
                  />
                  <p className="pr-3">+44</p>
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
                <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] w-full text-[#717171]">
                  <p className={`font-medium ${!phone ? "opacity-10" : ""}`}>
                    {phone || "N/A"}
                  </p>
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
              </div>
            </div>

            <div className="flex flex-col items-left justify-start mt-3">
              <span className="text-gray-600 font-medium text-sm text-[#717171] pb-1">Company Address</span>
              <div className="grid grid-cols-2 gap-2">
                <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] text-[#717171] gap-2">
                  <p className={`font-medium ${!country ? "opacity-10" : ""}`}>
                    {country || "N/A"}
                  </p>
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
                <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] w-full text-[#717171]">
                  <p className={`font-medium ${!state ? "opacity-10" : ""}`}>
                    {state || "N/A"}
                  </p>
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] text-[#717171] gap-2">
                  <p className={`font-medium ${!zipcode ? "opacity-10" : ""}`}>
                    {zipcode || "N/A"}
                  </p>
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
                <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] w-full text-[#717171]">
                  <p className={`font-medium ${!town ? "opacity-10" : ""}`}>
                    {town || "N/A"}
                  </p>
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
              </div>

              <div className="grid grid-cols-1 mt-2">
                <span className="font-semibold rounded-lg p-1 pl-4 flex justify-between items-center bg-[#FBFBFB] text-[#717171] gap-2">
                  <p className={`font-medium ${!companyAddress ? "opacity-10" : ""}`}>
                    {companyAddress || "N/A"}
                  </p>
                  <Button variant="link" className="text-[#FF7F33] underline"></Button>
                </span>
              </div>
            </div>
          </div>

          {/* Subscription Totals */}
          <div className="space-y-3 bg-[#FBFBFB] rounded-lg p-2 px-4">
            <span className="flex text-xs font-semibold text-[#010156] bg-gray-100 px-3 py-1 rounded-full w-fit mt-3">
              <Image
                src={Vector}
                alt="icon"
                className="w-2 h-2 mr-1 mt-1 rounded-full"
              />
              Subscription Total
            </span>
            <div className="flex justify-between font-medium">
              <span className="text-[#010156] text-sm">
                {planName} ({pricing.extensionsCount} × £{basePricePerExtension.toFixed(2)})
              </span>
              <span className="text-[#010156] text-sm">£{pricing.basePrice.toFixed(2)}</span>
            </div>
            {pricing.additionalNumbersCost > 0 && (
              <div className="flex justify-between font-medium">
                <span className="text-[#010156] text-sm">Additional numbers ({pricing.numbersCount - 1})</span>
                <span className="text-[#010156] text-sm">£{pricing.additionalNumbersCost.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-medium">
              <span className="text-[#010156] text-sm">VAT (20%)</span>
              <span className="text-[#010156] text-sm">£{pricing.vat.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-4">
              <span className="text-[#010156] text-base">Grand Total</span>
              <span className="text-[#010156] text-base">£{pricing.total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
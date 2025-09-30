import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function IVRs() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-[#010156] mb-6">Search</h1>
      
      <div className="space-y-6">
        <section>
          <h2 className="text-lg font-semibold text-[#010156] mb-3">Name</h2>
          <div className="space-y-2 pl-4">
            <p className="text-gray-800">Petrocamivr</p>
            <p className="text-gray-800">linkorgivr</p>
            <p className="text-gray-800">linkorgrepeativr</p>
          </div>
        </section>

        <hr className="border-gray-200" />

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-[#010156]">Number</h2>
            <Button variant="ghost" className="text-[#010156] hover:bg-[#010156]/10 p-2 h-auto">
              <div className="flex items-center gap-1">
                <ChevronUp className="h-4 w-4" />
                <ChevronDown className="h-4 w-4 -ml-1" />
              </div>
            </Button>
          </div>
          <div className="space-y-2 pl-4">
            <p className="text-gray-800">1003</p>
            <p className="text-gray-800">3007</p>
            <p className="text-gray-800">3008</p>
          </div>
        </section>

        <div className="flex justify-center items-center pt-4 text-gray-500 text-sm">
          Page 1 of 1
        </div>
      </div>
    </div>
  );
}
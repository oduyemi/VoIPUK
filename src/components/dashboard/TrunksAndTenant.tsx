"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Download } from "lucide-react";
import { Input } from "../ui/input";

const tenantTrucks = [
  {
    id: "442034390071",
    name:"Oriental Energy",
    code: "980",
    trunks: [{name:"CEDARVIEW"}, {name: "DDlog"}, {name:"LinkorgContactCenterTrunck"}],
  },
  {
   id: "442034390071",
    name:"Argentina Capital",
    code: "981",
    trunks: [{name:"LinkorgVoipMa"}, {name:"LinkorgVoipPr"}, {name:"LinkorgVoipR"}],
  },
  {
   id: "442034390071",
    name:"CEDARVIEW",
    code: "982",
    trunks: [{name: "LinkorgVoipVoB"}, {name: "LinkorgVoipVoB2"}, {name:"Multiskill"}, {name:"OrientalEneergy"}],
  },
  {
    id: "442034390071",
    name:"CEDARVIEW",
    code: "992",
    trunks: [{name:"CEDARVIEW"}, {name: "DDlog"}, {name:"LinkorgContactCenterTrunck"}],
  },
  {
   id: "442034390071",
    name:"CEDARVIEW",
    code: "993",
     trunks: [{name:"LinkorgVoipMa"}, {name:"LinkorgVoipPr"}, {name:"LinkorgVoipR"}],
  },
  {
   id: "442034390071",
    name:"CEDARVIEW",
    code: "994",
    trunks: [{name: "LinkorgVoipVoB"}, {name: "LinkorgVoipVoB2"}, {name:"Multiskill"}, {name:"OrientalEneergy"}],
  },
  {
    id: "442034390071",
    name:"CEDARVIEW",
    code: "995",
    trunks: [{name:"CEDARVIEW"}, {name: "DDlog"}, {name:"LinkorgContactCenterTrunck"}],
  },
  {
   id: "442034390071",
    name:"CEDARVIEW",
    code: "996",
    trunks: [{name:"LinkorgVoipMa"}, {name:"LinkorgVoipPr"}, {name:"LinkorgVoipR"}],
  },
  {
   id: "442034390071",
    name:"CEDARVIEW",
    code: "997",
    trunks: [{name: "LinkorgVoipVoB"}, {name: "LinkorgVoipVoB2"}, {name:"Multiskill"}, {name:"OrientalEneergy"}],
  },
  {
   id: "442034390071",
    name:"CEDARVIEW",
    code: "998",
    trunks: [{name:"CEDARVIEW"}, {name: "DDlog"}, {name:"LinkorgContactCenterTrunck"}],
  },
];

export const TrunksAndTenant: React.FC = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = tenantTrucks.filter((row) =>
    row.id.toLowerCase().includes(query.toLowerCase())
  );

  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const downloadCSV = () => {
    const headers = Object.keys(tenantTrucks[0]).join(",");
    const rows = filtered.map((r) =>
      Object.values(r)
        .map((v) => `"${v}"`)
        .join(",")
    );
    const csv = [headers, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "did-routes.csv";
    link.click();
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-4 overflow-x-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3">
        <Input
          placeholder="Search Trunks and Tenants..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full md:w-64"
        />
        <Button variant="outline" onClick={downloadCSV} className="flex gap-2">
          <Download className="w-4 h-4" /> Download CSV
        </Button>
      </div>

      <table className="min-w-full text-sm text-left text-gray-700">
        <thead className="bg-[#010156] text-white">
          <tr>
            <th className="px-4 py-3">Tenant Name</th>
            <th className="px-4 py-3">Tenant Code</th>
            <th className="px-4 py-3">Trunks</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((row, index) => (
            <tr
              key={index}
              className="border-b hover:bg-gray-50 transition duration-150"
            >
              <td className="px-4 py-3 font-medium">{row.name}</td>
              <td className="px-4 py-3">{row.code}</td>
             <td className="px-4 py-3 flex flex-wrap gap-2">
                {row.trunks.map((t, i) => (
                    <div
                    key={i}
                    className="border px-2 py-1 rounded text-xs font-medium bg-gray-100"
                    >
                    {i + 1}. {t.name}
                    </div>
                ))}
                </td>



            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex items-center justify-between pt-4 text-sm text-gray-500">
        <span>
          Page {page} of {totalPages}
        </span>
        <div className="space-x-2">
          <Button
            size="sm"
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
};

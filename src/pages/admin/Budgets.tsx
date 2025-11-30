// TIME BUDGETS AND ACTUALS - COMPLETE VERSION MATCHING CLIENT TEMPLATE
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VisualScrollStepper from './Planningphasesstepper';
import FileUpload from './FileUpload';

// TYPES
interface StaffMember {
  id: string;
  name: string;
  title: string;
  category: string;
  chargeOutRate: number;
  budgetHours: number;
  budgetCost: number;
  priorYearHours: number;
  priorYearCost: number;
}

interface WeeklyActual {
  id: string;
  weekEnded: string;
  partner: number;
  manager: number;
  s1: number;
  ss1: number;
  aa1: number;
  totalHours: number;
}

interface PriorYearFees {
  auditInterim: number;
  auditFinal: number;
  accountancy: number;
  totalFees: number;
}

interface Disbursements {
  printingStationery: number;
  travelTransport: number;
  totalDisbursements: number;
}

interface TimeBudgetData {
  clientName: string;
  periodEnded: string;
  preparedBy: string;
  preparedDate: string;
  reviewedBy: string;
  reviewedDate: string;
  
  staffMembers: StaffMember[];
  priorYearFees: PriorYearFees;
  disbursements: Disbursements;
  weeklyActuals: WeeklyActual[];
  
  billedInterim: number;
  billedFinal: number;
}

// DEFAULT STAFF CATEGORIES AND RATES
const DEFAULT_STAFF_CATEGORIES = [
  { title: 'Partner', category: 'Partner', rate: 12000 },
  { title: 'Manager', category: 'Sup 1', rate: 3600 },
  { title: 'Senior', category: 'S1', rate: 2600 },
  { title: 'Semi Senior', category: 'SS1', rate: 1200 },
  { title: 'Audit Assistant', category: 'AA1', rate: 700 },
];

const TimeBudgetsComplete: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<TimeBudgetData>({
    clientName: '',
    periodEnded: '',
    preparedBy: '',
    preparedDate: new Date().toISOString().split('T')[0],
    reviewedBy: '',
    reviewedDate: '',
    staffMembers: [
      { id: '1', name: 'Samson J. Ddungu', title: 'Partner', category: 'Partner', chargeOutRate: 12000, budgetHours: 4, budgetCost: 0, priorYearHours: 0, priorYearCost: 0 },
      { id: '2', name: 'Mike Kizito', title: 'Manager', category: 'Sup 1', chargeOutRate: 3600, budgetHours: 8, budgetCost: 0, priorYearHours: 0, priorYearCost: 0 },
      { id: '3', name: '', title: 'Senior', category: 'S1', chargeOutRate: 2600, budgetHours: 66, budgetCost: 0, priorYearHours: 0, priorYearCost: 0 },
      { id: '4', name: '', title: 'Semi Senior', category: 'SS1', chargeOutRate: 1200, budgetHours: 41, budgetCost: 0, priorYearHours: 0, priorYearCost: 0 },
      { id: '5', name: '', title: 'Audit Assistant', category: 'AA1', chargeOutRate: 700, budgetHours: 41, budgetCost: 0, priorYearHours: 0, priorYearCost: 0 },
      { id: '6', name: '', title: 'Audit Assistant', category: 'AA1', chargeOutRate: 700, budgetHours: 41, budgetCost: 0, priorYearHours: 0, priorYearCost: 0 },
    ],
    priorYearFees: {
      auditInterim: 0,
      auditFinal: 0,
      accountancy: 0,
      totalFees: 0,
    },
    disbursements: {
      printingStationery: 0,
      travelTransport: 0,
      totalDisbursements: 0,
    },
    weeklyActuals: [],
    billedInterim: 130000,
    billedFinal: 220000,
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Auto-calculate budget costs
  useEffect(() => {
    const updated = formData.staffMembers.map(staff => ({
      ...staff,
      budgetCost: staff.chargeOutRate * staff.budgetHours,
      priorYearCost: staff.chargeOutRate * staff.priorYearHours,
    }));
    setFormData(prev => ({ ...prev, staffMembers: updated }));
  }, []); // Only run once on mount

  // Auto-calculate prior year fees total
  useEffect(() => {
    const total = formData.priorYearFees.auditInterim + 
                  formData.priorYearFees.auditFinal + 
                  formData.priorYearFees.accountancy;
    setFormData(prev => ({
      ...prev,
      priorYearFees: { ...prev.priorYearFees, totalFees: total }
    }));
  }, [formData.priorYearFees.auditInterim, formData.priorYearFees.auditFinal, formData.priorYearFees.accountancy]);

  // Auto-calculate disbursements total
  useEffect(() => {
    const total = formData.disbursements.printingStationery + formData.disbursements.travelTransport;
    setFormData(prev => ({
      ...prev,
      disbursements: { ...prev.disbursements, totalDisbursements: total }
    }));
  }, [formData.disbursements.printingStationery, formData.disbursements.travelTransport]);

  // Update staff member
  const updateStaffMember = (id: string, field: keyof StaffMember, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      staffMembers: prev.staffMembers.map(staff => {
        if (staff.id !== id) return staff;
        
        const updated = { ...staff, [field]: value };
        updated.budgetCost = updated.chargeOutRate * updated.budgetHours;
        updated.priorYearCost = updated.chargeOutRate * updated.priorYearHours;
        
        return updated;
      })
    }));
  };

  // Add staff member
  const addStaffMember = () => {
    const newStaff: StaffMember = {
      id: Date.now().toString(),
      name: '',
      title: '',
      category: '',
      chargeOutRate: 0,
      budgetHours: 0,
      budgetCost: 0,
      priorYearHours: 0,
      priorYearCost: 0,
    };
    setFormData(prev => ({
      ...prev,
      staffMembers: [...prev.staffMembers, newStaff]
    }));
  };

  // Remove staff member
  const removeStaffMember = (id: string) => {
    setFormData(prev => ({
      ...prev,
      staffMembers: prev.staffMembers.filter(staff => staff.id !== id)
    }));
  };

  // Add weekly actual
  const addWeeklyActual = () => {
    const newWeek: WeeklyActual = {
      id: Date.now().toString(),
      weekEnded: new Date().toISOString().split('T')[0],
      partner: 0,
      manager: 0,
      s1: 0,
      ss1: 0,
      aa1: 0,
      totalHours: 0,
    };
    setFormData(prev => ({
      ...prev,
      weeklyActuals: [...prev.weeklyActuals, newWeek]
    }));
  };

  // Update weekly actual
  const updateWeeklyActual = (id: string, field: keyof WeeklyActual, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      weeklyActuals: prev.weeklyActuals.map(week => {
        if (week.id !== id) return week;
        
        const updated = { ...week, [field]: value };
        if (field !== 'weekEnded' && field !== 'totalHours') {
          updated.totalHours = updated.partner + updated.manager + updated.s1 + updated.ss1 + updated.aa1;
        }
        
        return updated;
      })
    }));
  };

  // Remove weekly actual
  const removeWeeklyActual = (id: string) => {
    setFormData(prev => ({
      ...prev,
      weeklyActuals: prev.weeklyActuals.filter(week => week.id !== id)
    }));
  };

  // Handle files change
  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files);
  };

  // Calculate budget totals
  const calculateBudgetTotals = () => {
    return {
      budgetHours: formData.staffMembers.reduce((sum, staff) => sum + staff.budgetHours, 0),
      budgetCost: formData.staffMembers.reduce((sum, staff) => sum + staff.budgetCost, 0),
      priorYearHours: formData.staffMembers.reduce((sum, staff) => sum + staff.priorYearHours, 0),
      priorYearCost: formData.staffMembers.reduce((sum, staff) => sum + staff.priorYearCost, 0),
    };
  };

  // Calculate actuals totals
  const calculateActualsTotals = () => {
    const totals = {
      partner: 0,
      manager: 0,
      s1: 0,
      ss1: 0,
      aa1: 0,
      totalHours: 0,
    };

    formData.weeklyActuals.forEach(week => {
      totals.partner += week.partner;
      totals.manager += week.manager;
      totals.s1 += week.s1;
      totals.ss1 += week.ss1;
      totals.aa1 += week.aa1;
      totals.totalHours += week.totalHours;
    });

    return totals;
  };

  // Calculate actual costs
  const calculateActualCosts = () => {
    const actualTotals = calculateActualsTotals();
    
    // Get rates from staff members by category
    const rates = {
      partner: formData.staffMembers.find(s => s.category === 'Partner')?.chargeOutRate || 0,
      manager: formData.staffMembers.find(s => s.category === 'Sup 1')?.chargeOutRate || 0,
      s1: formData.staffMembers.find(s => s.category === 'S1')?.chargeOutRate || 0,
      ss1: formData.staffMembers.find(s => s.category === 'SS1')?.chargeOutRate || 0,
      aa1: formData.staffMembers.find(s => s.category === 'AA1')?.chargeOutRate || 0,
    };

    const costs = {
      partner: actualTotals.partner * rates.partner,
      manager: actualTotals.manager * rates.manager,
      s1: actualTotals.s1 * rates.s1,
      ss1: actualTotals.ss1 * rates.ss1,
      aa1: actualTotals.aa1 * rates.aa1,
    };

    const totalCost = Object.values(costs).reduce((sum, cost) => sum + cost, 0);

    return { ...costs, totalCost, rates };
  };

  // Calculate profit/loss
  const calculateProfitLoss = () => {
    const actualCosts = calculateActualCosts();
    const totalBilled = formData.billedInterim + formData.billedFinal;
    return totalBilled - actualCosts.totalCost;
  };

  // Handle save
  const handleSave = () => {
    console.log('Saving time budget:', { ...formData, uploadedFiles });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-UG', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const budgetTotals = calculateBudgetTotals();
  const actualTotals = calculateActualsTotals();
  const actualCosts = calculateActualCosts();
  const profitLoss = calculateProfitLoss();

  return (
    <div className="min-h-screen bg-white">
      <VisualScrollStepper />
      <div className="bg-white">
        {/* Header */}
        <div className="px-8 py-8">
          <button
            onClick={() => navigate(-1)}
            className="text-[#0066CC] hover:text-[#003057] mb-4 flex items-center text-sm"
          >
            <span className="mr-2">←</span> Back to Planning
          </button>
          <h1 className="text-3xl font-semibold text-[#003057]">
            Time Budget and Actuals
          </h1>
          <p className="text-gray-600 mt-2 text-sm">
            Subject: Time Budget - 5.04
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-green-800 font-medium">Time budget saved successfully!</span>
          </div>
        )}

        {/* Client Information & Sign-off */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                placeholder="Client name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prepared By <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.preparedBy}
                onChange={(e) => setFormData({ ...formData, preparedBy: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                placeholder="Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.preparedDate}
                onChange={(e) => setFormData({ ...formData, preparedDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Period Ended <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.periodEnded}
                onChange={(e) => setFormData({ ...formData, periodEnded: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reviewed By <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.reviewedBy}
                onChange={(e) => setFormData({ ...formData, reviewedBy: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                placeholder="Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.reviewedDate}
                onChange={(e) => setFormData({ ...formData, reviewedDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
              />
            </div>
          </div>
        </div>

        {/* BUDGET Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#003057]">
              BUDGET
            </h2>
            <button
              onClick={addStaffMember}
              className="px-4 py-2 bg-[#0066CC] text-white rounded-lg hover:bg-[#003057] transition-colors text-sm font-medium"
            >
              + Add Staff Member
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900" rowSpan={2}>
                    Staff name
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900" rowSpan={2}>
                    Title
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900" rowSpan={2}>
                    Category
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900" colSpan={3}>
                    Current Year
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900" colSpan={2}>
                    Prior Year
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900" rowSpan={2}>
                    Actions
                  </th>
                </tr>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-center text-xs font-semibold text-gray-700">
                    Charge out rate per hour<br/>Shs
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-center text-xs font-semibold text-gray-700">
                    Time budget<br/>Hours
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-center text-xs font-semibold text-gray-700">
                    Total Budget<br/>Shs
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-center text-xs font-semibold text-gray-700">
                    Hours
                  </th>
                  <th className="border border-gray-300 px-4 py-2 text-center text-xs font-semibold text-gray-700">
                    Shs
                  </th>
                </tr>
              </thead>
              <tbody>
                {formData.staffMembers.map((staff) => (
                  <tr key={staff.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-2 py-2">
                      <input
                        type="text"
                        value={staff.name}
                        onChange={(e) => updateStaffMember(staff.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        placeholder="Staff name"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <select
                        value={staff.title}
                        onChange={(e) => {
                          const selected = DEFAULT_STAFF_CATEGORIES.find(cat => cat.title === e.target.value);
                          if (selected) {
                            updateStaffMember(staff.id, 'title', selected.title);
                            updateStaffMember(staff.id, 'category', selected.category);
                            updateStaffMember(staff.id, 'chargeOutRate', selected.rate);
                          }
                        }}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                      >
                        <option value="">Select...</option>
                        {DEFAULT_STAFF_CATEGORIES.map((cat) => (
                          <option key={cat.title} value={cat.title}>{cat.title}</option>
                        ))}
                      </select>
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <input
                        type="text"
                        value={staff.category}
                        onChange={(e) => updateStaffMember(staff.id, 'category', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] bg-gray-50"
                        placeholder="Category"
                        readOnly
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <input
                        type="number"
                        value={staff.chargeOutRate || ''}
                        onChange={(e) => updateStaffMember(staff.id, 'chargeOutRate', parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <input
                        type="number"
                        value={staff.budgetHours || ''}
                        onChange={(e) => updateStaffMember(staff.id, 'budgetHours', parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <div className="px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-right">
                        {formatCurrency(staff.budgetCost)}
                      </div>
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <input
                        type="number"
                        value={staff.priorYearHours || ''}
                        onChange={(e) => updateStaffMember(staff.id, 'priorYearHours', parseFloat(e.target.value) || 0)}
                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                        placeholder="0"
                      />
                    </td>
                    <td className="border border-gray-300 px-2 py-2">
                      <div className="px-3 py-2 text-sm bg-gray-50 rounded text-right">
                        {formatCurrency(staff.priorYearCost)}
                      </div>
                    </td>
                    <td className="border border-gray-300 px-2 py-2 text-center">
                      <button
                        onClick={() => removeStaffMember(staff.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
                {/* Total Row */}
                <tr className="bg-blue-50 font-semibold">
                  <td className="border border-gray-300 px-4 py-3 text-sm" colSpan={4}>
                    Total
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-sm text-right">
                    {budgetTotals.budgetHours}
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-sm text-right">
                    {formatCurrency(budgetTotals.budgetCost)}
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-sm text-right">
                    {budgetTotals.priorYearHours}
                  </td>
                  <td className="border border-gray-300 px-4 py-3 text-sm text-right">
                    {formatCurrency(budgetTotals.priorYearCost)}
                  </td>
                  <td className="border border-gray-300"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Prior Year Fees & Disbursements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Prior Year Fees */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#003057] mb-4">Prior Year Fees</h2>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-700">Audit fee - Interim</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Shs</span>
                  <input
                    type="number"
                    value={formData.priorYearFees.auditInterim || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      priorYearFees: { ...formData.priorYearFees, auditInterim: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-32 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-700">Audit fee - Final</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Shs</span>
                  <input
                    type="number"
                    value={formData.priorYearFees.auditFinal || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      priorYearFees: { ...formData.priorYearFees, auditFinal: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-32 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-700">Accountancy</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Shs</span>
                  <input
                    type="number"
                    value={formData.priorYearFees.accountancy || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      priorYearFees: { ...formData.priorYearFees, accountancy: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-32 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="pt-3 border-t flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-900">Total fees</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Shs</span>
                  <div className="w-32 px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-right">
                    {formatCurrency(formData.priorYearFees.totalFees)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Disbursements */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#003057] mb-4">Disbursements</h2>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-700">Printing and stationery</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Shs</span>
                  <input
                    type="number"
                    value={formData.disbursements.printingStationery || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      disbursements: { ...formData.disbursements, printingStationery: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-32 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-700">Travel and transport</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Shs</span>
                  <input
                    type="number"
                    value={formData.disbursements.travelTransport || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      disbursements: { ...formData.disbursements, travelTransport: parseFloat(e.target.value) || 0 }
                    })}
                    className="w-32 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="pt-3 border-t flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-900">Total disbursements</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Shs</span>
                  <div className="w-32 px-3 py-2 text-sm bg-blue-50 rounded font-semibold text-right">
                    {formatCurrency(formData.disbursements.totalDisbursements)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ACTUAL Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#003057]">
              ACTUAL
            </h2>
            <button
              onClick={addWeeklyActual}
              className="px-4 py-2 bg-[#0066CC] text-white rounded-lg hover:bg-[#003057] transition-colors text-sm font-medium"
            >
              + Add Week
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Week ended
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    Partner<br/><span className="text-xs font-normal text-gray-600">Hours</span>
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    Manager<br/><span className="text-xs font-normal text-gray-600">Hours</span>
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    S1<br/><span className="text-xs font-normal text-gray-600">Hours</span>
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    SS1<br/><span className="text-xs font-normal text-gray-600">Hours</span>
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    AA1<br/><span className="text-xs font-normal text-gray-600">Hours</span>
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    Total<br/><span className="text-xs font-normal text-gray-600">Hours</span>
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {formData.weeklyActuals.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                      No weekly actuals recorded yet. Click "Add Week" to start tracking.
                    </td>
                  </tr>
                ) : (
                  formData.weeklyActuals.map((week) => (
                    <tr key={week.id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="date"
                          value={week.weekEnded}
                          onChange={(e) => updateWeeklyActual(week.id, 'weekEnded', e.target.value)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={week.partner || ''}
                          onChange={(e) => updateWeeklyActual(week.id, 'partner', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-center"
                          placeholder="0"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={week.manager || ''}
                          onChange={(e) => updateWeeklyActual(week.id, 'manager', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-center"
                          placeholder="0"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={week.s1 || ''}
                          onChange={(e) => updateWeeklyActual(week.id, 's1', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-center"
                          placeholder="0"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={week.ss1 || ''}
                          onChange={(e) => updateWeeklyActual(week.id, 'ss1', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-center"
                          placeholder="0"
                        />
                      </td>
                      <td className="border border-gray-300 px-2 py-2">
                        <input
                          type="number"
                          value={week.aa1 || ''}
                          onChange={(e) => updateWeeklyActual(week.id, 'aa1', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-center"
                          placeholder="0"
                        />
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-center font-semibold">
                        {week.totalHours}
                      </td>
                      <td className="border border-gray-300 px-2 py-2 text-center">
                        <button
                          onClick={() => removeWeeklyActual(week.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
                
                {/* Total time row */}
                {formData.weeklyActuals.length > 0 && (
                  <>
                    <tr className="bg-blue-50 font-semibold">
                      <td className="border border-gray-300 px-4 py-3 text-sm">
                        Total time
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {actualTotals.partner}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {actualTotals.manager}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {actualTotals.s1}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {actualTotals.ss1}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {actualTotals.aa1}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {actualTotals.totalHours}
                      </td>
                      <td className="border border-gray-300"></td>
                    </tr>

                    {/* Charge out rate row */}
                    <tr className="bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 text-sm font-medium">
                        Charge out rate
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.rates.partner)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.rates.manager)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.rates.s1)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.rates.ss1)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.rates.aa1)}
                      </td>
                      <td className="border border-gray-300" colSpan={2}></td>
                    </tr>

                    {/* Total cost row */}
                    <tr className="bg-green-50 font-semibold">
                      <td className="border border-gray-300 px-4 py-3 text-sm">
                        Total cost
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.partner)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.manager)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.s1)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.ss1)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.aa1)}
                      </td>
                      <td className="border border-gray-300 px-4 py-3 text-sm text-center">
                        {formatCurrency(actualCosts.totalCost)}
                      </td>
                      <td className="border border-gray-300"></td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          {/* Billing and Profit/Loss */}
          {formData.weeklyActuals.length > 0 && (
            <div className="mt-6 bg-gray-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Less billed:</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-700">Interim</label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Shs</span>
                        <input
                          type="number"
                          value={formData.billedInterim || ''}
                          onChange={(e) => setFormData({ ...formData, billedInterim: parseFloat(e.target.value) || 0 })}
                          className="w-32 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                          placeholder="0"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-gray-700">Final</label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Shs</span>
                        <input
                          type="number"
                          value={formData.billedFinal || ''}
                          onChange={(e) => setFormData({ ...formData, billedFinal: parseFloat(e.target.value) || 0 })}
                          className="w-32 px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066CC] text-right"
                          placeholder="0"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className={`p-6 rounded-lg text-center ${profitLoss >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                    <div className="text-sm text-gray-700 mb-2">
                      {profitLoss >= 0 ? 'Profit on job' : 'Loss on job'}
                    </div>
                    <div className={`text-3xl font-bold ${profitLoss >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                      Shs {formatCurrency(Math.abs(profitLoss))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* File Upload Component - Supporting Documents */}
        <div className="mb-6">
          <FileUpload
            title="Time Budget Supporting Documents"
            description="Timesheets, staff schedules, billing records, or other time tracking documentation"
            isOptional={true}
            maxFiles={12}
            onFilesChange={handleFilesChange}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 border-2 border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-[#003057] text-white rounded-lg hover:bg-[#002040] font-medium transition-colors shadow-sm"
          >
            Save Budget
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimeBudgetsComplete;
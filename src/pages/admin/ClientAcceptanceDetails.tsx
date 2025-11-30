import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { clientAcceptanceApi } from '../../lib/api';
import { Button } from '../../components/ui/button';
import type { ClientAcceptanceAPIResponse } from '../preparer/client-acceptance/types';

const ClientAcceptanceDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [clientAcceptance, setClientAcceptance] = useState<ClientAcceptanceAPIResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const displayVal = (v: unknown) => {
    if (v === null || v === undefined) return 'N/A';
    if (typeof v === 'string') return v.trim() === '' ? 'N/A' : v;
    if (typeof v === 'number') return String(v);
    return String(v);
  };

  const displayDate = (d: unknown) => {
    if (!d) return 'N/A';
    try {
      return new Date(d as string).toLocaleDateString();
    } catch {
      return String(d);
    }
  };

  const displayCurrency = (v: unknown) => {
    if (v === null || v === undefined || v === '') return 'N/A';
    const num = Number(v);
    if (Number.isNaN(num)) return String(v);
    return num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const renderList = <T extends Record<string, unknown>>(arr: T[], labelFn: (item: T) => string) => {
    if (!arr || arr.length === 0) return <div className="text-gray-500">None</div>;
    return (
      <ul className="list-disc ml-6">
        {arr.map((it: T) => (
          <li key={(it.id as string | number) || JSON.stringify(it)}>{labelFn(it)}</li>
        ))}
      </ul>
    );
  };

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    clientAcceptanceApi.getClientAcceptance(Number(id))
      .then((data) => {
        setClientAcceptance(data);
        setLoading(false);
      })
      .catch((err) => {
        setError('Failed to load client acceptance details');
        setLoading(false);
        return err;
      });
  }, [id]);

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }
  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }
  if (!clientAcceptance) {
    return <div className="p-8 text-center">No details found.</div>;
  }

  // Render all crucial details for engagement partner — modern card layout
  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-5 flex items-center justify-between border-b">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{displayVal(clientAcceptance.client_details?.client_name)}</h1>
            <p className="text-sm text-gray-500 mt-1">Client acceptance summary and key metadata</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={() => window.history.back()}>Back</Button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Overview card */}
            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-md p-5">
                <h3 className="text-lg font-medium text-gray-800 mb-3">Company Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                  <div><span className="font-semibold">Industry:</span> {displayVal(clientAcceptance.client_details?.industry)}</div>
                  <div><span className="font-semibold">Primary Activity:</span> {displayVal(clientAcceptance.client_details?.primary_activity)}</div>
                  <div><span className="font-semibold">Registered Office:</span> {displayVal(clientAcceptance.client_details?.registered_office)}</div>
                  <div><span className="font-semibold">Date of Incorporation:</span> {displayDate(clientAcceptance.client_details?.date_of_incorporation)}</div>
                  <div><span className="font-semibold">Company Reg. No:</span> {displayVal(clientAcceptance.client_details?.company_registration_number)}</div>
                  <div><span className="font-semibold">Tax ID:</span> {displayVal(clientAcceptance.client_details?.tax_identification_number)}</div>
                  <div><span className="font-semibold">Annual Turnover:</span> {displayCurrency(clientAcceptance.client_details?.annual_turnover)}</div>
                  <div><span className="font-semibold">Gross Assets:</span> {displayCurrency(clientAcceptance.client_details?.gross_assets)}</div>
                  <div><span className="font-semibold">Employees:</span> {displayVal(clientAcceptance.client_details?.total_employees)}</div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white border rounded-md">
                  <h4 className="text-sm font-semibold text-gray-700">Conclusion</h4>
                  <p className="mt-2 text-gray-800 text-sm">{displayVal(clientAcceptance.conclusion_summary)}</p>
                </div>
                <div className="p-4 bg-white border rounded-md">
                  <h4 className="text-sm font-semibold text-gray-700">Decision Justification</h4>
                  <p className="mt-2 text-gray-800 text-sm">{displayVal(clientAcceptance.decision_justification)}</p>
                </div>
              </div>
            </div>

            {/* Right: status & approvals */}
            <aside className="space-y-4">
              <div className="p-4 bg-white border rounded-md">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-medium text-gray-500">Status</div>
                    <div className="mt-2">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${clientAcceptance.status === 'Approved' ? 'bg-green-100 text-green-800' : clientAcceptance.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' : clientAcceptance.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                        {displayVal(clientAcceptance.status)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white border rounded-md">
                <div className="text-xs font-medium text-gray-500">Overall Risk</div>
                <div className="mt-2">
                  <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${clientAcceptance.overall_client_risk === 'High' ? 'bg-red-100 text-red-800' : clientAcceptance.overall_client_risk === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                    {displayVal(clientAcceptance.overall_client_risk)}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-white border rounded-md">
                <div className="text-xs font-medium text-gray-500">Prepared</div>
                <div className="mt-2 text-sm text-gray-800">{displayVal(clientAcceptance.prepared_by_details?.full_name)}</div>
                <div className="text-sm text-gray-500">{displayDate(clientAcceptance.prepared_date)}</div>
              </div>

              <div className="p-4 bg-white border rounded-md">
                <div className="text-xs font-medium text-gray-500">Reviewed</div>
                <div className="mt-2 text-sm text-gray-800">{displayVal(clientAcceptance.reviewed_by_details?.full_name)}</div>
                <div className="text-sm text-gray-500">{displayDate(clientAcceptance.reviewed_date)}</div>
              </div>

              <div className="p-4 bg-white border rounded-md">
                <div className="text-xs font-medium text-gray-500">Partner Approval</div>
                <div className="mt-2 text-sm text-gray-800">{displayVal(clientAcceptance.partner_approved_by_details?.full_name)}</div>
                <div className="text-sm text-gray-500">{displayDate(clientAcceptance.partner_approval_date)}</div>
              </div>
            </aside>
          </div>

          {/* Lists: collapsible sections */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border rounded-md p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Shareholders</h3>
              {renderList(clientAcceptance.client_details?.shareholders || [], (s) => `${s.name} (${s.percent_ownership}% ownership, ${s.address})`)}
            </div>
            <div className="bg-white border rounded-md p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Directors</h3>
              {renderList(clientAcceptance.client_details?.directors || [], (d) => `${d.name} (${d.executive_responsibility}, ${d.address})`)}
            </div>
            <div className="bg-white border rounded-md p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Key Management</h3>
              {renderList(clientAcceptance.client_details?.key_management || [], (k) => `${k.name} (${k.position})`)}
            </div>
            <div className="bg-white border rounded-md p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Competitors & Related Parties</h3>
              {renderList(clientAcceptance.client_details?.competitors || [], (c) => `${c.name} (${c.position})`)}
              <div className="mt-3">
                {renderList(clientAcceptance.client_details?.related_parties || [], (r) => `${r.name} (${r.relationship}, ${r.nature_of_transactions})`)}
              </div>
            </div>
          </div>

          {/* Extensive grouped panels for remaining fields (non-id) */}
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Risk & Independence</h3>
                <div className="text-sm text-gray-700 space-y-2">
                  <div><span className="font-semibold">Overall Risk Justification:</span> {displayVal(clientAcceptance.overall_risk_justification)}</div>
                  <div><span className="font-semibold">Client Risk Rating:</span> {displayVal(clientAcceptance.client_risk_rating)}</div>
                  <div><span className="font-semibold">Independence Risk Rating:</span> {displayVal(clientAcceptance.independence_risk_rating)}</div>
                  <div><span className="font-semibold">Conflict of Interest Risk Rating:</span> {displayVal(clientAcceptance.conflict_of_interest_risk_rating)}</div>
                  <div><span className="font-semibold">Acceptance Independence Violation:</span> {displayVal(clientAcceptance.acceptance_independence_violation)}</div>
                  <div><span className="font-semibold">Acceptance Conflict Of Interest:</span> {displayVal(clientAcceptance.acceptance_conflict_of_interest)}</div>
                  <div><span className="font-semibold">Acceptance Conflict List:</span> {displayVal(clientAcceptance.conflicts_list)}</div>
                  <div><span className="font-semibold">Other Services Independence Impact:</span> {displayVal(clientAcceptance.other_services_independence_impact)}</div>
                  <div><span className="font-semibold">Other Services Details:</span> {displayVal(clientAcceptance.other_services_details)}</div>
                </div>
              </div>

              <div className="bg-white border rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Legal & Regulatory</h3>
                <div className="text-sm text-gray-700 space-y-2">
                  <div><span className="font-semibold">Significant Litigation:</span> {displayVal(clientAcceptance.significant_litigation)}</div>
                  <div><span className="font-semibold">Firm Litigation With Client:</span> {displayVal(clientAcceptance.firm_litigation_with_client)}</div>
                  <div><span className="font-semibold">Money Laundering Exposure:</span> {displayVal(clientAcceptance.money_laundering_exposure)}</div>
                  <div><span className="font-semibold">Client Money Laundering Indicators:</span> {displayVal(clientAcceptance.client_money_laundering_indicators)}</div>
                  <div><span className="font-semibold">Client Reputation Concerns:</span> {displayVal(clientAcceptance.client_reputation_concerns)}</div>
                  <div><span className="font-semibold">Legal & Regulatory Issues:</span> {displayVal(clientAcceptance.legal_regulatory_issues)}</div>
                  <div><span className="font-semibold">Has Management Letter:</span> {displayVal(clientAcceptance.has_management_letter)}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Financial & Accounting</h3>
                <div className="text-sm text-gray-700 space-y-2">
                  <div><span className="font-semibold">Financial Reporting Framework:</span> {displayVal(clientAcceptance.financial_reporting_framework)}</div>
                  <div><span className="font-semibold">Special Accounting Policies:</span> {displayVal(clientAcceptance.special_accounting_policies)}</div>
                  <div><span className="font-semibold">Qualified Reports Or Delays:</span> {displayVal(clientAcceptance.qualified_reports_or_delays)}</div>
                  <div><span className="font-semibold">Accounting Policies Integrity Doubt:</span> {displayVal(clientAcceptance.accounting_policies_integrity_doubt)}</div>
                  <div><span className="font-semibold">Part Of Complex Group:</span> {displayVal(clientAcceptance.part_of_complex_group)}</div>
                  <div><span className="font-semibold">Tax Complexities:</span> {displayVal(clientAcceptance.tax_complexities)}</div>
                  <div><span className="font-semibold">Tax Complexity Details:</span> {displayVal(clientAcceptance.tax_complexity_details)}</div>
                </div>
              </div>

              <div className="bg-white border rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Fees & Conflicts</h3>
                <div className="text-sm text-gray-700 space-y-2">
                  <div><span className="font-semibold">Client 15% Income:</span> {displayVal(clientAcceptance.client_15_percent_income)}</div>
                  <div><span className="font-semibold">Audit Fee 10%:</span> {displayVal(clientAcceptance.audit_fee_10_percent)}</div>
                  <div><span className="font-semibold">Client Fee Concerns:</span> {displayVal(clientAcceptance.client_fee_concerns)}</div>
                  <div><span className="font-semibold">Deferred Unpaid Fees:</span> {displayVal(clientAcceptance.deferred_unpaid_fees)}</div>
                  <div><span className="font-semibold">Non-Audit Services Concern:</span> {displayVal(clientAcceptance.non_audit_services_concern)}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Team & Competence</h3>
                <div className="text-sm text-gray-700 space-y-2">
                  <div><span className="font-semibold">Team Has Competence & Time:</span> {displayVal(clientAcceptance.team_has_competence_time)}</div>
                  <div><span className="font-semibold">Team Competence Details:</span> {displayVal(clientAcceptance.team_competence_details)}</div>
                  <div><span className="font-semibold">Partner Industry Experience (years):</span> {displayVal(clientAcceptance.partner_industry_experience_years)}</div>
                  <div><span className="font-semibold">Partner Rotation Required:</span> {displayVal(clientAcceptance.partner_rotation_required)}</div>
                  <div><span className="font-semibold">Experts Required:</span> {displayVal(clientAcceptance.experts_or_quality_reviewer_required)}</div>
                  <div><span className="font-semibold">Experts Details:</span> {displayVal(clientAcceptance.experts_required_details)}</div>
                </div>
              </div>

              <div className="bg-white border rounded-md p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Previous Auditor & Predecessor</h3>
                <div className="text-sm text-gray-700 space-y-2">
                  <div><span className="font-semibold">Predecessor Concerns:</span> {displayVal((clientAcceptance as unknown as Record<string, unknown>).predecessor_concerns)}</div>
                  <div><span className="font-semibold">Reasons For Non-Reappointment:</span> {displayVal((clientAcceptance as unknown as Record<string, unknown>).reasons_for_non_reappointment)}</div>
                  <div><span className="font-semibold">Auditor Change Reasons:</span> {displayVal(clientAcceptance.auditor_change_reasons)}</div>
                  <div><span className="font-semibold">Issues From Predecessor:</span> {displayVal((clientAcceptance as unknown as Record<string, unknown>).issues_from_predecessor)}</div>
                </div>
              </div>
            </div>

            <div className="bg-white border rounded-md p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Other Metadata</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                <div><span className="font-semibold">Period Ended:</span> {displayDate(clientAcceptance.period_ended)}</div>
                <div><span className="font-semibold">Prepared Date:</span> {displayDate(clientAcceptance.prepared_date)}</div>
                <div><span className="font-semibold">Created At:</span> {displayDate(clientAcceptance.created_at)}</div>
                <div><span className="font-semibold">Updated At:</span> {displayDate(clientAcceptance.updated_at)}</div>
                <div><span className="font-semibold">Is Public Interest Entity:</span> {displayVal(clientAcceptance.is_public_interest_entity)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientAcceptanceDetails;

import { useState } from 'react';

export interface AuditArea {
  id: string;
  name: string;
  comments: string;
  isSelected: boolean;
}

export interface SubstantiveProcedure {
  id: string;
  area: string;
  canRelyOnAnalytical: 'YES' | 'NO' | 'N/A' | '';
  comments: string;
  auditAreaRef?: string;
}

export interface AnalyticalReviewData {
  objectives: string[];
  auditAreas: AuditArea[];
  additionalComments: string;
  conclusionSenior: string;
  conclusionDate: string;
  substantiveProcedures: SubstantiveProcedure[];
}

const INITIAL_OBJECTIVES = [
  "To use analytical procedure as a risk assessment procedure to obtain an understanding of the entity and its environment, and at the conclusion stage to form an opinion as to whether the financial statements taken as a whole are consistent with our understanding of the business.",
  "To provide a basis for advising the client."
];

const INITIAL_AUDIT_AREAS: AuditArea[] = [
  {
    id: 'gross-profit',
    name: '(a) Gross profit',
    comments: '',
    isSelected: true
  },
  {
    id: 'borrowings',
    name: '(b) Borrowings',
    comments: '',
    isSelected: true
  },
  {
    id: 'operating-expenses',
    name: '(c) Operating expenses',
    comments: '',
    isSelected: true
  },
  {
    id: 'other-administration-expenses',
    name: '(d) Other administration expenses',
    comments: '',
    isSelected: false
  },
  {
    id: 'other-income',
    name: '(e) Other income',
    comments: '',
    isSelected: false
  },
  {
    id: 'intangible-assets',
    name: '(f) Intangible assets',
    comments: '',
    isSelected: false
  },
  {
    id: 'other',
    name: '(g) Any other (please specify)',
    comments: '',
    isSelected: false
  }
];

const INITIAL_ADDITIONAL_COMMENTS = "NB: Since we can not list all the audit areas provide any other option to enable one to add whatever may be applicable in their circumstances\n\nHere someone should be able to choose as many audit areas as may be applicable to them.\n\nAlso once any audit area is chosen the provision for comment/conclusion should be made available for one to be able to narrate about that audit area.";

export const useAnalyticalReviewForm = () => {
  const [formData, setFormData] = useState<AnalyticalReviewData>({
    objectives: INITIAL_OBJECTIVES,
    auditAreas: INITIAL_AUDIT_AREAS,
    additionalComments: INITIAL_ADDITIONAL_COMMENTS,
    conclusionSenior: '',
    conclusionDate: '',
    substantiveProcedures: [
      {
        id: 'default',
        area: '',
        canRelyOnAnalytical: '',
        comments: '',
        auditAreaRef: ''
      }
    ]
  });

  // Objectives Operations
  const handleObjectiveChange = (index: number, value: string) => {
    const newObjectives = [...formData.objectives];
    newObjectives[index] = value;
    setFormData({ ...formData, objectives: newObjectives });
  };

  const addObjective = () => {
    setFormData({
      ...formData,
      objectives: [...formData.objectives, '']
    });
  };

  const removeObjective = (index: number) => {
    const newObjectives = formData.objectives.filter((_, i) => i !== index);
    setFormData({ ...formData, objectives: newObjectives });
  };

  // Audit Areas Operations
  const toggleAuditArea = (areaId: string) => {
    const updatedAreas = formData.auditAreas.map(area =>
      area.id === areaId ? { ...area, isSelected: !area.isSelected } : area
    );
    setFormData({ ...formData, auditAreas: updatedAreas });
  };

  const updateAreaComments = (areaId: string, comments: string) => {
    const updatedAreas = formData.auditAreas.map(area =>
      area.id === areaId ? { ...area, comments } : area
    );
    setFormData({ ...formData, auditAreas: updatedAreas });
  };

  const addPredefinedArea = (areaName: string) => {
    const newArea: AuditArea = {
      id: areaName.toLowerCase().replace(/\s+/g, '-'),
      name: areaName,
      comments: '',
      isSelected: true
    };
    
    setFormData({
      ...formData,
      auditAreas: [...formData.auditAreas, newArea]
    });
  };

  const addCustomArea = (areaName: string) => {
    if (areaName.trim()) {
      const newArea: AuditArea = {
        id: areaName.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
        name: areaName.trim(),
        comments: '',
        isSelected: true
      };
      
      setFormData({
        ...formData,
        auditAreas: [...formData.auditAreas, newArea]
      });
      return true;
    }
    return false;
  };

  const removeAuditArea = (areaId: string) => {
    const updatedAreas = formData.auditAreas.filter(area => area.id !== areaId);
    setFormData({ ...formData, auditAreas: updatedAreas });
  };

  // Substantive Procedures Operations
  const addSubstantiveProcedure = () => {
    const newProcedure: SubstantiveProcedure = {
      id: 'procedure-' + Date.now(),
      area: '',
      canRelyOnAnalytical: '',
      comments: '',
      auditAreaRef: ''
    };
    
    setFormData({
      ...formData,
      substantiveProcedures: [...formData.substantiveProcedures, newProcedure]
    });
  };

  const updateSubstantiveProcedure = (
    procedureId: string, 
    field: keyof SubstantiveProcedure, 
    value: string
  ) => {
    const updatedProcedures = formData.substantiveProcedures.map(proc =>
      proc.id === procedureId ? { ...proc, [field]: value } : proc
    );
    setFormData({ ...formData, substantiveProcedures: updatedProcedures });
  };

  const removeSubstantiveProcedure = (procedureId: string) => {
    if (formData.substantiveProcedures.length > 1) {
      const updatedProcedures = formData.substantiveProcedures.filter(
        proc => proc.id !== procedureId
      );
      setFormData({ ...formData, substantiveProcedures: updatedProcedures });
    }
  };

  // Conclusion Operations
  const updateConclusion = (field: 'conclusionSenior' | 'conclusionDate', value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  // Save Operation
  const handleSave = () => {
    console.log('Saving Analytical Review:', formData);
    // Here you would typically save to backend
    alert('Analytical Review saved successfully!');
  };

  // Computed Values
  const selectedAreas = formData.auditAreas.filter(area => area.isSelected);
  const unselectedAreas = formData.auditAreas.filter(area => !area.isSelected);

  return {
    // State
    formData,
    selectedAreas,
    unselectedAreas,

    // Objectives Operations
    handleObjectiveChange,
    addObjective,
    removeObjective,

    // Audit Areas Operations
    toggleAuditArea,
    updateAreaComments,
    addPredefinedArea,
    addCustomArea,
    removeAuditArea,

    // Substantive Procedures Operations
    addSubstantiveProcedure,
    updateSubstantiveProcedure,
    removeSubstantiveProcedure,

    // Conclusion Operations
    updateConclusion,

    // Save
    handleSave
  };
};

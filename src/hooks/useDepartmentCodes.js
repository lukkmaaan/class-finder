import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'classFinder_deptCodes';
const EXTRACTION_KEY = 'classFinder_deptExtraction';
const ACAD_YEAR_KEY = 'classFinder_acadYearCodes';

const defaultCodes = [
  { shortCode: 'BCM', departmentName: 'B.Com' },
  { shortCode: 'BBA', departmentName: 'BBA' },
  { shortCode: 'BSC', departmentName: 'B.Sc' },
  { shortCode: 'BA', departmentName: 'B.A' },
  { shortCode: 'BSCM', departmentName: 'B.Sc Mathematics' },
  { shortCode: 'BSCP', departmentName: 'B.Sc Physics' },
  { shortCode: 'BSCC', departmentName: 'B.Sc Chemistry' },
];

const defaultAcadYears = [
  { yearCode: 'X', yearName: '2024-2025' },
  { yearCode: 'W', yearName: '2023-2024' },
  { yearCode: 'V', yearName: '2022-2023' },
];

const defaultExtraction = { collegeCodeLength: 3, acadYearCodeLength: 1, deptCodeLength: 3 };

const loadCodes = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : null;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultCodes;
  } catch {
    return defaultCodes;
  }
};

const loadAcadYears = () => {
  try {
    const stored = localStorage.getItem(ACAD_YEAR_KEY);
    const parsed = stored ? JSON.parse(stored) : null;
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultAcadYears;
  } catch {
    return defaultAcadYears;
  }
};

const loadExtraction = () => {
  try {
    const stored = localStorage.getItem(EXTRACTION_KEY);
    const parsed = stored ? JSON.parse(stored) : defaultExtraction;
    return {
      collegeCodeLength: parsed.collegeCodeLength ?? 3,
      acadYearCodeLength: parsed.acadYearCodeLength ?? 1,
      deptCodeLength: parsed.deptCodeLength ?? 3
    };
  } catch {
    return defaultExtraction;
  }
};

export const useDepartmentCodes = () => {
  const [codes, setCodes] = useState(loadCodes);
  const [acadYears, setAcadYears] = useState(loadAcadYears);
  const [extraction, setExtraction] = useState(loadExtraction);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(codes));
  }, [codes]);

  useEffect(() => {
    localStorage.setItem(ACAD_YEAR_KEY, JSON.stringify(acadYears));
  }, [acadYears]);

  useEffect(() => {
    localStorage.setItem(EXTRACTION_KEY, JSON.stringify(extraction));
  }, [extraction]);

  const addCode = (shortCode, departmentName) => {
    const trimmed = shortCode.trim().toUpperCase();
    if (!trimmed || !departmentName.trim()) return;
    if (codes.some((c) => c.shortCode === trimmed)) return;
    setCodes((prev) => [...prev, { shortCode: trimmed, departmentName: departmentName.trim() }]);
  };

  const updateCode = (oldShortCode, shortCode, departmentName) => {
    const trimmed = shortCode.trim().toUpperCase();
    setCodes((prev) =>
      prev.map((c) =>
        c.shortCode === oldShortCode ? { shortCode: trimmed, departmentName: departmentName.trim() } : c
      )
    );
  };

  const deleteCode = (shortCode) => {
    setCodes((prev) => prev.filter((c) => c.shortCode !== shortCode));
  };

  const addAcadYear = (yearCode, yearName) => {
    const trimmed = yearCode.trim().toUpperCase();
    if (!trimmed || !yearName.trim()) return;
    if (acadYears.some((y) => y.yearCode === trimmed)) return;
    setAcadYears((prev) => [...prev, { yearCode: trimmed, yearName: yearName.trim() }]);
  };

  const updateAcadYear = (oldYearCode, yearCode, yearName) => {
    const trimmed = yearCode.trim().toUpperCase();
    setAcadYears((prev) =>
      prev.map((y) =>
        y.yearCode === oldYearCode ? { yearCode: trimmed, yearName: yearName.trim() } : y
      )
    );
  };

  const deleteAcadYear = (yearCode) => {
    setAcadYears((prev) => prev.filter((y) => y.yearCode !== yearCode));
  };

  const setExtractionConfig = (config) => {
    setExtraction((prev) => ({ ...prev, ...config }));
  };

  const parseRegNo = (registerNumber) => {
    const regNo = (registerNumber || '').toString().trim().toUpperCase();
    const { collegeCodeLength = 3, acadYearCodeLength = 1, deptCodeLength = 3 } = extraction;

    // Split based on lengths
    const collegeCode = regNo.substring(0, collegeCodeLength);
    const yearCode = regNo.substring(collegeCodeLength, collegeCodeLength + acadYearCodeLength);
    const deptCodePart = regNo.substring(collegeCodeLength + acadYearCodeLength, collegeCodeLength + acadYearCodeLength + deptCodeLength);
    const rollNo = regNo.substring(collegeCodeLength + acadYearCodeLength + deptCodeLength);

    const deptMatch = codes.find(c => c.shortCode === deptCodePart);
    const yearMatch = acadYears.find(y => y.yearCode === yearCode);

    return {
      collegeCode,
      yearCode,
      academicYear: yearMatch ? yearMatch.yearName : yearCode,
      departmentCode: deptCodePart,
      departmentName: deptMatch ? deptMatch.departmentName : deptCodePart,
      rollNo,
      fullRegNo: regNo
    };
  };

  const getDepartmentFromRegNo = (registerNumber) => {
    const parsed = parseRegNo(registerNumber);
    return parsed.departmentName;
  };

  return {
    codes,
    acadYears,
    extraction,
    addCode,
    updateCode,
    deleteCode,
    addAcadYear,
    updateAcadYear,
    deleteAcadYear,
    setExtractionConfig,
    getDepartmentFromRegNo,
    parseRegNo,
  };
};

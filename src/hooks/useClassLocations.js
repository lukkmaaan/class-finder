import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'classFinder_classLocations';

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('Error loading class locations:', e);
    return [];
  }
};

export const useClassLocations = () => {
  const [locations, setLocations] = useState(loadFromStorage);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
  }, [locations]);

  const addLocation = (data) => {
    const newLoc = {
      id: Date.now().toString(),
      departmentId: data.departmentId,
      departmentName: data.departmentName,
      className: data.className,
      academicYear: data.academicYear,
      buildingLocation: data.buildingLocation ?? "",
      room: data.room,
      seatCapacity: data.seatCapacity ?? "",
    };
    setLocations((prev) => [...prev, newLoc]);
    return newLoc;
  };

  const updateLocation = (id, data) => {
    setLocations((prev) =>
      prev.map((loc) =>
        loc.id === id ? { ...loc, ...data } : loc
      )
    );
  };

  const deleteLocation = (id) => {
    setLocations((prev) => prev.filter((loc) => loc.id !== id));
  };

  const findLocation = (departmentName, className, academicYear) => {
    return locations.find(
      (loc) =>
        loc.departmentName === departmentName &&
        loc.className === className &&
        loc.academicYear === academicYear
    );
  };

  return {
    locations,
    addLocation,
    updateLocation,
    deleteLocation,
    findLocation,
  };
};

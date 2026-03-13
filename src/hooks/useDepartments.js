import { useState, useEffect } from 'react';

export const BUILDING_OPTIONS = ['North', 'Main', 'New'];

// Custom hook for managing departments using localStorage
export const useDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load departments from localStorage on mount
  useEffect(() => {
    try {
      const storedDepartments = localStorage.getItem('departments');
      if (storedDepartments) {
        const parsedDepartments = JSON.parse(storedDepartments);
        setDepartments(parsedDepartments);
      }
    } catch (error) {
      console.error('Error loading departments from localStorage:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save departments to localStorage whenever departments change
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem('departments', JSON.stringify(departments));
      } catch (error) {
        console.error('Error saving departments to localStorage:', error);
      }
    }
  }, [departments, loading]);

  // Add a new department
  const addDepartment = (departmentData) => {
    const validBuilding = departmentData.buildingLocation && BUILDING_OPTIONS.includes(departmentData.buildingLocation)
      ? departmentData.buildingLocation
      : 'Main';
    const newDepartment = {
      id: Date.now().toString(),
      name: departmentData.name,
      programs: departmentData.programs || [],
      image: departmentData.image || null,
      buildingLocation: validBuilding,
      createdAt: new Date().toISOString()
    };

    setDepartments(prevDepartments => [...prevDepartments, newDepartment]);
    return newDepartment;
  };

  // Update an existing department
  const updateDepartment = (id, departmentData) => {
    const validBuilding = departmentData.buildingLocation && BUILDING_OPTIONS.includes(departmentData.buildingLocation)
      ? departmentData.buildingLocation
      : 'Main';
    setDepartments(prevDepartments =>
      prevDepartments.map(dept =>
        dept.id === id
          ? {
              ...dept,
              name: departmentData.name,
              programs: departmentData.programs || [],
              image: departmentData.image || dept.image,
              buildingLocation: validBuilding,
              updatedAt: new Date().toISOString()
            }
          : dept
      )
    );
  };

  // Delete a department
  const deleteDepartment = (id) => {
    setDepartments(prevDepartments =>
      prevDepartments.filter(dept => dept.id !== id)
    );
  };

  // Get a department by ID
  const getDepartmentById = (id) => {
    return departments.find(dept => dept.id === id);
  };

  return {
    departments,
    loading,
    addDepartment,
    updateDepartment,
    deleteDepartment,
    getDepartmentById
  };
};
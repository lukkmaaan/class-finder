import { useState, useEffect } from 'react';

const EVENTS_STORAGE_KEY = 'classFinder_events';

// Helper function to convert file to base64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};

// Custom hook for managing events
export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load events from localStorage on mount
  useEffect(() => {
    const loadEvents = () => {
      try {
        const storedEvents = localStorage.getItem(EVENTS_STORAGE_KEY);
        if (storedEvents) {
          const parsedEvents = JSON.parse(storedEvents);
          setEvents(parsedEvents);
        }
      } catch (error) {
        console.error('Error loading events from localStorage:', error);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  // Save events to localStorage
  const saveEvents = (newEvents) => {
    try {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(newEvents));
      setEvents(newEvents);
    } catch (error) {
      console.error('Error saving events to localStorage:', error);
    }
  };

  // Add new event
  const addEvent = async (eventData) => {
    const newId = Date.now().toString();
    let imageBase64 = null;

    // Handle image upload
    if (eventData.image) {
      try {
        imageBase64 = await fileToBase64(eventData.image);
      } catch (error) {
        console.error('Error converting image to base64:', error);
      }
    }

    // Format event data to match Events component expectations
    const newEvent = {
      id: newId,
      title: eventData.name, // Map name to title
      date: eventData.date,
      time: '10:00 AM', // Default time, can be made configurable later
      venue: eventData.venue,
      description: eventData.description,
      img: imageBase64, // Store base64 image
    };

    const updatedEvents = [...events, newEvent];
    saveEvents(updatedEvents);
    return newEvent;
  };

  // Update existing event
  const updateEvent = async (eventId, eventData) => {
    let imageBase64 = null;

    // Handle image upload if new image provided
    if (eventData.image && eventData.image instanceof File) {
      try {
        imageBase64 = await fileToBase64(eventData.image);
      } catch (error) {
        console.error('Error converting image to base64:', error);
      }
    }

    const updatedEvents = events.map(event => {
      if (event.id === eventId) {
        return {
          ...event,
          title: eventData.name || event.title,
          date: eventData.date || event.date,
          venue: eventData.venue || event.venue,
          description: eventData.description || event.description,
          img: imageBase64 || event.img, // Keep existing image if no new one
        };
      }
      return event;
    });

    saveEvents(updatedEvents);
  };

  // Delete event
  const deleteEvent = (eventId) => {
    const updatedEvents = events.filter(event => event.id !== eventId);
    saveEvents(updatedEvents);
  };

  return {
    events,
    loading,
    addEvent,
    updateEvent,
    deleteEvent,
  };
};
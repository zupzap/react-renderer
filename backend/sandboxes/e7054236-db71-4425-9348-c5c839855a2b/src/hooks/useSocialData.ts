import { useState, useEffect } from 'react';
import { SocialData } from '../types';
import { mockSocialData } from '../utils/mockData';

interface UseSocialDataReturn {
  data: SocialData | null;
  loading: boolean;
  error: string | null;
}

export const useSocialData = (): UseSocialDataReturn => {
  const [data, setData] = useState<SocialData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);
      setError(null);
      setTimeout(() => {
        try {
          // Simulate a successful API call
          setData(mockSocialData);
          setLoading(false);
        } catch (e) {
          // Simulate an API error
          setError('Failed to fetch social media data. Please try again later.');
          setLoading(false);
          console.error(e);
        }
      }, 1500); // Simulate network delay
    };

    fetchData();
  }, []);

  return { data, loading, error };
};
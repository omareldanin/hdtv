'use client';

import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { client } from '@/lib/graphql-client';

type ReportType = 'general' | 'instructors' | 'courses' | 'detailed' | 'employee' | 'program';

type Organization = {
  id: string;
  name: string;
};

export default function ReportsSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingType, setLoadingType] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [selectedOrganization, setSelectedOrganization] = useState<string>('');
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [organizationsLoading, setOrganizationsLoading] = useState(true);
  const [organizationsError, setOrganizationsError] = useState<string | null>(null);
  const locale = useLocale();
  const t = useTranslations('reports');

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const fetchOrganizations = async () => {
    try {
      setOrganizationsLoading(true);
      setOrganizationsError(null);
      
      const response = await client.query({
        organizations: {
          id: true,
          name_ar: true,
          name_en: true,
          is_active: true,
          status: true
        }
      });

      if (response.organizations) {
        const activeOrgs = response.organizations
          .filter(org => org.is_active && org.status === 'published')
          .map(org => ({
            id: org.id.toString(),
            name: locale === 'ar' ? (org.name_ar || org.name_en || '') : (org.name_en || org.name_ar || '')
          }));
        
        setOrganizations(activeOrgs);
      }
    } catch (error) {
      console.error('Error fetching organizations:', error);
      setOrganizationsError('Failed to load organizations');
      // Fallback to mock data if there's an error
      setOrganizations([
        { id: 'org1', name: 'HDTC Main Campus' },
        { id: 'org2', name: 'HDTC Online Division' },
        { id: 'org3', name: 'HDTC Corporate Training' },
        { id: 'org4', name: 'HDTC Technical Institute' }
      ]);
    } finally {
      setOrganizationsLoading(false);
    }
  };

  const downloadReport = async (reportType: ReportType) => {
    setIsLoading(true);
    setLoadingType(reportType);
    
    try {
      const params = new URLSearchParams({ locale });
      
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);
      if (selectedOrganization) params.append('organizationId', selectedOrganization);
      
      const response = await fetch(`/api/reports/${reportType}?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to generate report');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Get filename from response headers or create default
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = `${reportType}_report_${new Date().toISOString().split('T')[0]}.xlsx`;
      
      if (contentDisposition) {
        const matches = contentDisposition.match(/filename[^;=\n]*=((['\"]).*?\2|[^;\n]*)/);
        if (matches && matches[1]) {
          filename = matches[1].replace(/['"]/g, '');
        }
      }
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error downloading report:', error);
      alert(t('downloadError'));
    } finally {
      setIsLoading(false);
      setLoadingType(null);
    }
  };

  const reports = [
    {
      id: 'general',
      titleKey: 'generalReport.title',
      descriptionKey: 'generalReport.description',
      icon: 'fas fa-chart-bar',
      color: 'blue'
    },
    {
      id: 'instructors',
      titleKey: 'instructorReport.title',
      descriptionKey: 'instructorReport.description',
      icon: 'fas fa-user-tie',
      color: 'green'
    },
    {
      id: 'courses',
      titleKey: 'courseReport.title',
      descriptionKey: 'courseReport.description',
      icon: 'fas fa-graduation-cap',
      color: 'purple'
    },
    {
      id: 'detailed',
      titleKey: 'detailedReport.title',
      descriptionKey: 'detailedReport.description',
      icon: 'fas fa-list-alt',
      color: 'orange'
    },
    {
      id: 'employee',
      titleKey: 'employeeReport.title',
      descriptionKey: 'employeeReport.description',
      icon: 'fas fa-user',
      color: 'red'
    },
    {
      id: 'program',
      titleKey: 'programReport.title',
      descriptionKey: 'programReport.description',
      icon: 'fas fa-tasks',
      color: 'indigo'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, { bg: string; hover: string; text: string }> = {
      blue: { bg: 'bg-blue-600', hover: 'hover:bg-blue-700', text: 'text-blue-600' },
      green: { bg: 'bg-green-600', hover: 'hover:bg-green-700', text: 'text-green-600' },
      purple: { bg: 'bg-purple-600', hover: 'hover:bg-purple-700', text: 'text-purple-600' },
      orange: { bg: 'bg-orange-600', hover: 'hover:bg-orange-700', text: 'text-orange-600' },
      red: { bg: 'bg-red-600', hover: 'hover:bg-red-700', text: 'text-red-600' },
      indigo: { bg: 'bg-indigo-600', hover: 'hover:bg-indigo-700', text: 'text-indigo-600' }
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">
          {t('title')}
        </h3>
        <i className="fas fa-file-excel text-green-600 text-xl"></i>
      </div>
      
      <p className="text-gray-600 text-sm mb-6">
        {t('description')}
      </p>

      {/* Filter Controls */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-4">
          {t('filters.title') || 'Report Filters'}
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('filters.startDate') || 'Start Date'}
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('filters.endDate') || 'End Date'}
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          {/* Organization Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('filters.organization') || 'Organization'}
            </label>
            <select
              value={selectedOrganization}
              onChange={(e) => setSelectedOrganization(e.target.value)}
              disabled={organizationsLoading}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <option value="">
                {organizationsLoading ? 
                  (t('filters.loadingOrganizations') || 'Loading organizations...') : 
                  (t('filters.allOrganizations') || 'All Organizations')
                }
              </option>
              {!organizationsLoading && organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </select>
            {organizationsError && (
              <p className="mt-1 text-xs text-red-600">
                {organizationsError}
              </p>
            )}
          </div>
        </div>
        
        {/* Clear Filters Button */}
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => {
              setStartDate('');
              setEndDate('');
              setSelectedOrganization('');
            }}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <i className="fas fa-times me-2"></i>
            {t('filters.clearFilters') || 'Clear Filters'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report) => {
          const colors = getColorClasses(report.color);
          return (
            <div key={report.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <i className={`${report.icon} ${colors.text} text-lg me-3`}></i>
                <h4 className="font-medium text-gray-900">
                  {t(report.titleKey)}
                </h4>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {t(report.descriptionKey)}
              </p>
              <button
                onClick={() => downloadReport(report.id as ReportType)}
                disabled={isLoading}
                className={`w-full flex items-center justify-center px-4 py-2 ${colors.bg} text-white rounded-lg ${colors.hover} transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isLoading && loadingType === report.id ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white me-2"></div>
                    {t('downloading')}
                  </>
                ) : (
                  <>
                    <i className="fas fa-download me-2"></i>
                    {t('download')}
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Report Information */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h5 className="font-medium text-gray-900 mb-2">
          {t('features.title')}
        </h5>
        <ul className="text-sm text-gray-600 space-y-1">
          <li className="flex items-center">
            <i className="fas fa-check text-green-600 me-2"></i>
            {t('features.excelFormat')}
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-600 me-2"></i>
            {t('features.bilingualSupport')}
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-600 me-2"></i>
            {t('features.realTimeData')}
          </li>
          <li className="flex items-center">
            <i className="fas fa-check text-green-600 me-2"></i>
            {t('features.statisticalSummary')}
          </li>
        </ul>
      </div>
    </div>
  );
}
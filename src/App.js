import React, { useState, useEffect, useMemo } from 'react';
import { Search, Building2, MapPin, Briefcase, ChevronLeft, ChevronRight, ArrowUpDown, Filter, X, TrendingUp, Users } from 'lucide-react';

const mockCompanies = [
  { id: 1, name: 'TechCorp Solutions', location: 'San Francisco, CA', industry: 'Technology', employees: 500, founded: 2015, growth: '+15%' },
  { id: 2, name: 'Global Finance Ltd', location: 'New York, NY', industry: 'Finance', employees: 1200, founded: 2008, growth: '+8%' },
  { id: 3, name: 'HealthCare Plus', location: 'Boston, MA', industry: 'Healthcare', employees: 800, founded: 2012, growth: '+22%' },
  { id: 4, name: 'EduTech Academy', location: 'Austin, TX', industry: 'Education', employees: 250, founded: 2018, growth: '+31%' },
  { id: 5, name: 'Green Energy Co', location: 'Seattle, WA', industry: 'Energy', employees: 450, founded: 2016, growth: '+18%' },
  { id: 6, name: 'Fashion Forward', location: 'Los Angeles, CA', industry: 'Retail', employees: 320, founded: 2019, growth: '+12%' },
  { id: 7, name: 'AutoDrive Systems', location: 'Detroit, MI', industry: 'Automotive', employees: 950, founded: 2010, growth: '+7%' },
  { id: 8, name: 'CloudNet Services', location: 'San Francisco, CA', industry: 'Technology', employees: 680, founded: 2017, growth: '+25%' },
  { id: 9, name: 'Food Innovations', location: 'Chicago, IL', industry: 'Food & Beverage', employees: 420, founded: 2014, growth: '+10%' },
  { id: 10, name: 'Smart Real Estate', location: 'Miami, FL', industry: 'Real Estate', employees: 200, founded: 2020, growth: '+40%' },
  { id: 11, name: 'Media Dynamics', location: 'New York, NY', industry: 'Media', employees: 550, founded: 2011, growth: '+14%' },
  { id: 12, name: 'BioTech Research', location: 'Boston, MA', industry: 'Healthcare', employees: 380, founded: 2013, growth: '+28%' },
  { id: 13, name: 'Logistics Pro', location: 'Dallas, TX', industry: 'Logistics', employees: 720, founded: 2009, growth: '+9%' },
  { id: 14, name: 'Creative Studios', location: 'Los Angeles, CA', industry: 'Media', employees: 290, founded: 2016, growth: '+20%' },
  { id: 15, name: 'FinServe Global', location: 'New York, NY', industry: 'Finance', employees: 1500, founded: 2005, growth: '+6%' },
];

const CompaniesDirectory = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [viewMode, setViewMode] = useState('cards');
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 6;

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCompanies(mockCompanies);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch companies. Please try again.');
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const industries = useMemo(() => 
    [...new Set(companies.map(c => c.industry))].sort(),
    [companies]
  );

  const locations = useMemo(() => 
    [...new Set(companies.map(c => c.location))].sort(),
    [companies]
  );

  const filteredCompanies = useMemo(() => {
    let filtered = companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIndustry = !selectedIndustry || company.industry === selectedIndustry;
      const matchesLocation = !selectedLocation || company.location === selectedLocation;
      return matchesSearch && matchesIndustry && matchesLocation;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [companies, searchTerm, selectedIndustry, selectedLocation, sortConfig]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedIndustry('');
    setSelectedLocation('');
    setCurrentPage(1);
    setSortConfig({ key: null, direction: 'asc' });
  };

  const activeFiltersCount = [selectedIndustry, selectedLocation].filter(Boolean).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin"></div>
            <div className="absolute top-0 left-0 w-24 h-24 border-4 border-transparent border-t-pink-500 rounded-full animate-spin" style={{animationDuration: '1.5s'}}></div>
          </div>
          <p className="mt-6 text-xl text-purple-200 font-light animate-pulse">Loading companies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 backdrop-blur-xl border border-red-500/20 rounded-2xl p-8 max-w-md">
          <p className="text-red-300 text-lg font-medium mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="w-full px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-red-500/50 transition-all duration-300"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-8 px-4 relative overflow-hidden">
     
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center mb-12 animate-fadeIn">
          <div className="inline-block mb-4 px-6 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-full border border-purple-500/30">
            <span className="text-purple-300 text-sm font-medium">Discover Leading Companies</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent mb-4">
            Companies Directory
          </h1>
          <p className="text-purple-200/70 text-lg">Explore {companies.length} innovative companies worldwide</p>
        </div>

        
        <div className="mb-6 max-w-3xl mx-auto">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-5 w-5 text-purple-300 group-hover:text-purple-200 transition-colors" />
            <input
              type="text"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-14 pr-6 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
            />
          </div>
        </div>

        <div className="mb-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors"
            >
              <Filter className="h-5 w-5" />
              <span className="font-medium">Filters</span>
              {activeFiltersCount > 0 && (
                <span className="px-2 py-1 bg-purple-500 text-white text-xs rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>
            
            <div className="flex items-center gap-3">
              <div className="text-sm text-purple-200/70">
                {filteredCompanies.length} results
              </div>
              {activeFiltersCount > 0 && (
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-purple-200 rounded-xl transition-all duration-300 text-sm flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Clear
                </button>
              )}
              <button
                onClick={() => setViewMode(viewMode === 'table' ? 'cards' : 'table')}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 text-sm"
              >
                {viewMode === 'table' ? 'Card View' : 'Table View'}
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/10 animate-fadeIn">
              <select
                value={selectedIndustry}
                onChange={(e) => {
                  setSelectedIndustry(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                <option value="" className="bg-slate-800">All Industries</option>
                {industries.map(industry => (
                  <option key={industry} value={industry} className="bg-slate-800">{industry}</option>
                ))}
              </select>

              <select
                value={selectedLocation}
                onChange={(e) => {
                  setSelectedLocation(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
              >
                <option value="" className="bg-slate-800">All Locations</option>
                {locations.map(location => (
                  <option key={location} value={location} className="bg-slate-800">{location}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {filteredCompanies.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-16 text-center">
            <Building2 className="h-20 w-20 text-purple-300/50 mx-auto mb-6" />
            <h3 className="text-2xl font-semibold text-purple-200 mb-2">No companies found</h3>
            <p className="text-purple-200/60">Try adjusting your search or filters</p>
          </div>
        ) : viewMode === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {paginatedCompanies.map((company, idx) => (
              <div 
                key={company.id} 
                className="group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:-translate-y-2"
                style={{animationDelay: `${idx * 0.1}s`}}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Building2 className="h-6 w-6 text-purple-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white group-hover:text-purple-200 transition-colors">{company.name}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="h-3 w-3 text-green-400" />
                        <span className="text-xs text-green-400 font-medium">{company.growth}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-purple-200/80">
                    <MapPin className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{company.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-purple-200/80">
                    <Briefcase className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{company.industry}</span>
                  </div>
                  <div className="flex items-center gap-3 text-purple-200/80">
                    <Users className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm">{company.employees} employees</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <span className="text-sm text-purple-200/60">Founded {company.founded}</span>
                  <div className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full">
                    <span className="text-xs font-medium text-purple-200">{company.industry}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl">
                  <tr>
                    <th className="px-6 py-4 text-left">
                      <button 
                        onClick={() => handleSort('name')} 
                        className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors font-semibold"
                      >
                        Company <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-purple-200 font-semibold">Location</th>
                    <th className="px-6 py-4 text-left text-purple-200 font-semibold">Industry</th>
                    <th className="px-6 py-4 text-left">
                      <button 
                        onClick={() => handleSort('employees')} 
                        className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors font-semibold"
                      >
                        Employees <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left">
                      <button 
                        onClick={() => handleSort('founded')} 
                        className="flex items-center gap-2 text-purple-200 hover:text-white transition-colors font-semibold"
                      >
                        Founded <ArrowUpDown className="h-4 w-4" />
                      </button>
                    </th>
                    <th className="px-6 py-4 text-left text-purple-200 font-semibold">Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {paginatedCompanies.map((company, idx) => (
                    <tr 
                      key={company.id} 
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-6 py-4 font-semibold text-white">{company.name}</td>
                      <td className="px-6 py-4 text-purple-200/80">{company.location}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-200 rounded-full text-sm">
                          {company.industry}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-purple-200/80">{company.employees}</td>
                      <td className="px-6 py-4 text-purple-200/80">{company.founded}</td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-green-400 font-medium">
                          <TrendingUp className="h-4 w-4" />
                          {company.growth}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

       
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 text-purple-200"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-12 h-12 rounded-xl font-medium transition-all duration-300 ${
                    currentPage === i + 1
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 scale-110'
                      : 'bg-white/5 backdrop-blur-xl border border-white/10 text-purple-200 hover:bg-white/10 hover:border-purple-500/50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 text-purple-200"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompaniesDirectory;
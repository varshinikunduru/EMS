// Utility functions for EMS

export const generateId = () => {
  return 'EMP' + Date.now().toString().slice(-6) + Math.floor(Math.random() * 100);
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const formatSalary = (amount) => {
  if (!amount) return '-';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
};

export const DEPARTMENTS = [
  'Engineering', 'Human Resources', 'Finance', 'Marketing',
  'Operations', 'Sales', 'Design', 'Legal', 'Product', 'Support'
];

export const DESIGNATIONS = {
  Engineering: ['Software Engineer', 'Senior Engineer', 'Tech Lead', 'Engineering Manager', 'DevOps Engineer'],
  'Human Resources': ['HR Executive', 'HR Manager', 'Recruiter', 'HR Director'],
  Finance: ['Financial Analyst', 'Accountant', 'Finance Manager', 'CFO'],
  Marketing: ['Marketing Executive', 'Content Writer', 'SEO Specialist', 'Marketing Manager'],
  Operations: ['Operations Executive', 'Operations Manager', 'Business Analyst'],
  Sales: ['Sales Executive', 'Account Manager', 'Sales Manager', 'VP Sales'],
  Design: ['UI Designer', 'UX Designer', 'Graphic Designer', 'Design Lead'],
  Legal: ['Legal Counsel', 'Compliance Officer', 'Legal Manager'],
  Product: ['Product Manager', 'Product Analyst', 'VP Product'],
  Support: ['Support Executive', 'Support Lead', 'Customer Success Manager'],
};

export const STATUS_OPTIONS = ['Active', 'On Leave', 'Resigned', 'Probation'];

export const DEMO_EMPLOYEES = [
  {
    id: 'EMP001',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@ems.com',
    phone: '9876543210',
    department: 'Engineering',
    designation: 'Tech Lead',
    salary: 125000,
    dateOfJoining: '2021-03-15',
    status: 'Active',
    avatar: 'AS',
    skills: ['React', 'Node.js', 'MongoDB'],
    address: 'Hyderabad, Telangana',
  },
  {
    id: 'EMP002',
    name: 'Priya Patel',
    email: 'priya.patel@ems.com',
    phone: '9845678901',
    department: 'Human Resources',
    designation: 'HR Manager',
    salary: 85000,
    dateOfJoining: '2020-07-01',
    status: 'Active',
    avatar: 'PP',
    skills: ['Recruitment', 'Performance Management'],
    address: 'Mumbai, Maharashtra',
  },
  {
    id: 'EMP003',
    name: 'Rohit Verma',
    email: 'rohit.verma@ems.com',
    phone: '9912345678',
    department: 'Finance',
    designation: 'Financial Analyst',
    salary: 92000,
    dateOfJoining: '2022-01-10',
    status: 'Probation',
    avatar: 'RV',
    skills: ['Excel', 'SAP', 'Financial Modeling'],
    address: 'Delhi, NCR',
  },
  {
    id: 'EMP004',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@ems.com',
    phone: '9765432109',
    department: 'Design',
    designation: 'UX Designer',
    salary: 78000,
    dateOfJoining: '2021-11-20',
    status: 'Active',
    avatar: 'SR',
    skills: ['Figma', 'Adobe XD', 'User Research'],
    address: 'Bengaluru, Karnataka',
  },
  {
    id: 'EMP005',
    name: 'Kiran Nair',
    email: 'kiran.nair@ems.com',
    phone: '9988776655',
    department: 'Sales',
    designation: 'Sales Manager',
    salary: 110000,
    dateOfJoining: '2019-05-25',
    status: 'On Leave',
    avatar: 'KN',
    skills: ['CRM', 'Negotiation', 'Lead Generation'],
    address: 'Chennai, Tamil Nadu',
  },
];

export const validateEmployee = (data) => {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address';
  if (!data.phone || !/^[6-9]\d{9}$/.test(data.phone)) errors.phone = 'Enter a valid 10-digit Indian mobile number';
  if (!data.department) errors.department = 'Please select a department';
  if (!data.designation) errors.designation = 'Please select a designation';
  if (!data.salary || isNaN(data.salary) || Number(data.salary) < 10000) errors.salary = 'Salary must be a number ≥ ₹10,000';
  if (!data.dateOfJoining) errors.dateOfJoining = 'Date of Joining is required';
  if (!data.status) errors.status = 'Please select a status';
  return errors;
};

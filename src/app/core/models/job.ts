export interface Job {
    id: number;
    title: string;
    company: string;
    companyLogo?: string;
    location: string;

    workMode: 'remote' | 'hybrid' | 'onsite';
    employmentType: 'full-time' | 'part-time' | 'internship';
    experienceLevel: 'intern' | 'junior' | 'middle' | 'senior';

    salaryMin?: number;
    salaryMax?: number;
    currency: string;

    description: string;
    skills: string[];
    createdAt: string;
}

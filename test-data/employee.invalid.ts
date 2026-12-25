import { PersonalDetails } from "./employee.data";

type InvalidCase = {
    name: string;
    data: Partial<PersonalDetails>;
    field: string;
    error: string;
}

export const invalidPersonalDetails: InvalidCase[] = [
    { name: 'first name too long', data: { firstName: 'a'.repeat(31) }, field: 'Employee Full Name', error: 'Should not exceed 30 characters' },
    { name: 'last name too long', data: { lastName: 'a'.repeat(31) }, field: 'Employee Full Name', error: 'Should not exceed 30 characters' },
    { name: 'employee id too long', data: { employeeId: '1'.repeat(11) }, field: 'Employee Id', error: 'Should not exceed 10 characters' },
    { name: 'license no. too long', data: { licenseNumber: 'a'.repeat(31) }, field: "Driver's License Number", error: 'Should not exceed 30 characters' },
    { name: 'invalid date of birth', data: { dateOfBirth: '2024-45-13' }, field: 'Date of Birth', error: 'Should be a valid date in yyyy-dd-mm format' },
    { name: 'invalid license expiry', data: { licenseExpiry: 'abc' }, field: 'License Expiry Date', error: 'Should be a valid date in yyyy-dd-mm format' },
]


export const boundaryNames = [
  { name: 'max length (30)',     value: 'a'.repeat(30) },
  { name: 'single character',    value: 'A' },
  { name: 'apostrophe',          value: "O'Brien" },
  { name: 'accented characters', value: 'José' },
  { name: 'Thai characters',     value: 'สมชาย' },
];
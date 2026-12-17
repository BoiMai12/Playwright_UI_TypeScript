import { randomEmployeeId, uid, yearsFromNow } from "./utils";

export type EmployeeData = {
    firstName: string;
    middleName: string;
    lastName: string;
    employeeId?: string;
}

export type Employee = EmployeeData & { empNumber: number };

// export function uniqueEMployeeData(): EmployeeData{
//   const uid = Date.now().toString().slice(-6) + Math.floor(Math.random() * 10);
//     return {firstName: 'Auto', middleName: 'M', lastName: `User${uid}`, employeeId: uid}
// }


export function buildEmployee(overrides: Partial<EmployeeData> = {}): EmployeeData {
    const id = uid();
    return {
        firstName: 'Auto',
        middleName: 'M',
        lastName: `User${id}`,
        ...overrides,
    };
}


///--------Update: Employee details form ----------
export const NATIONALITY = { THAI: 'Thai', JAPANESE: 'Japanese', AMERICAN: 'American' } as const;
export const MARITAL_STATUS = { SINGLE: 'Single', MARRIED: 'Married', OTHER: 'Other' } as const;
export const GENDER = { MALE: 'Male', FEMALE: 'Female' } as const
export type Gender = (typeof GENDER)[keyof typeof GENDER]
export type PersonalDetails = {
    firstName: string;
    middleName: string;
    lastName: string;
    employeeId: string;
    otherId: string;
    licenseNumber: string;
    licenseExpiry: string;  // yyyy-dd-mm
    nationality: string;
    maritalStatus: string;
    dateOfBirth: string;    // yyyy-dd-mm
    gender: Gender;
}

export function buildPersonalDetails(overrides: Partial<PersonalDetails> = {}): PersonalDetails {
    const id = uid();
    return {
        firstName: 'Updated',
        middleName: 'Mid',
        lastName: `Name${id}`,
        employeeId: randomEmployeeId(),          // 10 random digits (OrangeHRM max is 10)
        otherId: `OID${id}`,
        licenseNumber: `DL${id}`,
        licenseExpiry: yearsFromNow(3),    // always in the future
        nationality: NATIONALITY.THAI,
        maritalStatus: MARITAL_STATUS.MARRIED,
        dateOfBirth: yearsFromNow(-30),    // 30 years old
        gender: GENDER.FEMALE,
        ...overrides,
    }
}


// ----- Update: Custom Fields form -----
export const BLOOD_TYPE = { A_POS: 'A+', B_POS: 'B+', O_POS: 'O+', AB_POS: 'AB+' } as const;

// using define method
export type CustomFields = {
    bloodType: string;
    testField: string
};

//using for test data
export function buildCustomFields(overrides: Partial<CustomFields> = {}): CustomFields {
    return {
        bloodType: BLOOD_TYPE.O_POS,
        testField: `Auto text ${uid()}`,
        ...overrides,
    }
}

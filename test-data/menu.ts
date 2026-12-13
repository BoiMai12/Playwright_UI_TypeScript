export const MENU = {
    Admin: /\/admin\/viewSystemUsers/,
    PIM: /\/pim\/viewEmployeeList/,
    Leave: /\/leave\/viewLeaveList/,
    Time: /\/time\/viewEmployeeTimesheet/,
    Recruitment: /\/recruitment\/viewCandidates/,
    'My Info': /\/pim\/viewPersonalDetails/,
    Performance: /\/performance\/searchEvaluatePerformanceReview/,
    Dashboard: /\/dashboard\/index/
} as const

export type MenuItem = keyof typeof MENU;
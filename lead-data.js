export const COUNSELORS = ["Aditi Sharma", "Rohan Mehta", "Priya Nair", "Karan Verma", "Sneha Iyer"];
export const PROGRAMS = ["MBA", "B.Tech CSE", "B.Des"];
export const STAGES = ["Inquiry", "Counseling", "Application"];
export const RISK_REASONS = ["No response after 3 attempts", "Stalled 5+ days", "Missed session, no reschedule"];
export const CURRENT_COUNSELOR = "Aditi Sharma";

// Aditi Sharma's portfolio (Counselor Lead List screen) — 10 leads, ~half flagged
const aditiLeads = [
  { id: 1, name: "Ananya Rao", phone: "+91 98765 43210", program: "MBA", stage: "Counseling", lastActivity: "6 days ago", riskReason: "Stalled 5+ days", auditTrail: [
    { actor: "Aditi Sharma", action: "Viewed alert", timestamp: "Jul 21, 10:02 AM" }
  ] },
  { id: 2, name: "Vikram Desai", phone: "+91 91234 56780", program: "B.Tech CSE", stage: "Application", lastActivity: "2 hours ago", riskReason: null, auditTrail: [] },
  { id: 3, name: "Ishita Kapoor", phone: "+91 99887 66554", program: "MBA", stage: "Inquiry", lastActivity: "9 days ago", riskReason: "No response after 3 attempts", auditTrail: [
    { actor: "Aditi Sharma", action: "Viewed alert", timestamp: "Jul 20, 3:45 PM" },
    { actor: "Aditi Sharma", action: "Snoozed 3 days", timestamp: "Jul 20, 3:47 PM" }
  ] },
  { id: 4, name: "Rahul Menon", phone: "+91 90000 11223", program: "B.Des", stage: "Counseling", lastActivity: "1 day ago", riskReason: null, auditTrail: [] },
  { id: 5, name: "Neha Joshi", phone: "+91 98111 22334", program: "MBA", stage: "Application", lastActivity: "3 days ago", riskReason: "Missed session, no reschedule", auditTrail: [] },
  { id: 6, name: "Aditya Bhatt", phone: "+91 97654 32109", program: "B.Tech CSE", stage: "Inquiry", lastActivity: "4 hours ago", riskReason: null, auditTrail: [] },
  { id: 7, name: "Meera Pillai", phone: "+91 96543 21098", program: "B.Des", stage: "Application", lastActivity: "7 days ago", riskReason: "Stalled 5+ days", auditTrail: [] },
  { id: 8, name: "Siddharth Rao", phone: "+91 95432 10987", program: "MBA", stage: "Counseling", lastActivity: "12 days ago", riskReason: "No response after 3 attempts", auditTrail: [
    { actor: "Aditi Sharma", action: "Viewed alert", timestamp: "Jul 19, 11:20 AM" }
  ] },
  { id: 9, name: "Kavya Nair", phone: "+91 94321 09876", program: "B.Tech CSE", stage: "Application", lastActivity: "5 hours ago", riskReason: null, auditTrail: [] },
  { id: 10, name: "Arjun Iyer", phone: "+91 93210 98765", program: "B.Des", stage: "Inquiry", lastActivity: "1 day ago", riskReason: null, auditTrail: [] }
];

// Broader org-wide leads for the Manager Rollup screen (includes Aditi's above plus other counselors)
const otherLeads = [
  { id: 11, name: "Tanvi Shah", counselor: "Rohan Mehta", program: "MBA", stage: "Counseling", lastActivity: "6 days ago", riskReason: "Stalled 5+ days", auditTrail: [
    { actor: "Rohan Mehta", action: "Viewed alert", timestamp: "Jul 21, 9:10 AM" },
    { actor: "Rohan Mehta", action: "Marked as handled", timestamp: "Jul 21, 9:30 AM" }
  ] },
  { id: 12, name: "Devansh Gupta", counselor: "Rohan Mehta", program: "B.Tech CSE", stage: "Application", lastActivity: "1 day ago", riskReason: null, auditTrail: [] },
  { id: 13, name: "Pooja Reddy", counselor: "Rohan Mehta", program: "MBA", stage: "Inquiry", lastActivity: "8 days ago", riskReason: "No response after 3 attempts", auditTrail: [] },
  { id: 14, name: "Yash Malhotra", counselor: "Rohan Mehta", program: "B.Des", stage: "Counseling", lastActivity: "4 days ago", riskReason: "Missed session, no reschedule", auditTrail: [
    { actor: "Rohan Mehta", action: "Viewed alert", timestamp: "Jul 20, 2:15 PM" }
  ] },
  { id: 15, name: "Diya Krishnan", counselor: "Rohan Mehta", program: "MBA", stage: "Application", lastActivity: "3 hours ago", riskReason: null, auditTrail: [] },
  { id: 16, name: "Rehan Ahmed", counselor: "Rohan Mehta", program: "B.Tech CSE", stage: "Inquiry", lastActivity: "2 days ago", riskReason: null, auditTrail: [] },
  { id: 17, name: "Sanya Kapoor", counselor: "Priya Nair", program: "B.Des", stage: "Application", lastActivity: "7 days ago", riskReason: "Stalled 5+ days", auditTrail: [] },
  { id: 18, name: "Manav Chopra", counselor: "Priya Nair", program: "MBA", stage: "Counseling", lastActivity: "10 days ago", riskReason: "No response after 3 attempts", auditTrail: [
    { actor: "Priya Nair", action: "Viewed alert", timestamp: "Jul 18, 4:05 PM" },
    { actor: "Priya Nair", action: "Snoozed 7 days", timestamp: "Jul 18, 4:07 PM" }
  ] },
  { id: 19, name: "Ira Sen", counselor: "Priya Nair", program: "B.Tech CSE", stage: "Inquiry", lastActivity: "5 hours ago", riskReason: null, auditTrail: [] },
  { id: 20, name: "Ojas Trivedi", counselor: "Priya Nair", program: "MBA", stage: "Application", lastActivity: "2 days ago", riskReason: null, auditTrail: [] },
  { id: 21, name: "Naina Bhalla", counselor: "Priya Nair", program: "B.Des", stage: "Counseling", lastActivity: "3 days ago", riskReason: "Missed session, no reschedule", auditTrail: [] },
  { id: 22, name: "Kabir Saxena", counselor: "Priya Nair", program: "MBA", stage: "Inquiry", lastActivity: "6 hours ago", riskReason: null, auditTrail: [] },
  { id: 23, name: "Riya D'Souza", counselor: "Karan Verma", program: "B.Tech CSE", stage: "Application", lastActivity: "9 days ago", riskReason: "No response after 3 attempts", auditTrail: [] },
  { id: 24, name: "Aryan Kulkarni", counselor: "Karan Verma", program: "MBA", stage: "Counseling", lastActivity: "6 days ago", riskReason: "Stalled 5+ days", auditTrail: [
    { actor: "Karan Verma", action: "Viewed alert", timestamp: "Jul 19, 10:00 AM" }
  ] },
  { id: 25, name: "Zara Khan", counselor: "Karan Verma", program: "B.Des", stage: "Inquiry", lastActivity: "1 day ago", riskReason: null, auditTrail: [] },
  { id: 26, name: "Vivaan Choudhary", counselor: "Karan Verma", program: "MBA", stage: "Application", lastActivity: "4 hours ago", riskReason: null, auditTrail: [] },
  { id: 27, name: "Anika Bose", counselor: "Karan Verma", program: "B.Tech CSE", stage: "Counseling", lastActivity: "4 days ago", riskReason: "Missed session, no reschedule", auditTrail: [] },
  { id: 28, name: "Dev Patel", counselor: "Karan Verma", program: "B.Des", stage: "Application", lastActivity: "1 day ago", riskReason: null, auditTrail: [] },
  { id: 29, name: "Nitya Ramaswamy", counselor: "Sneha Iyer", program: "MBA", stage: "Inquiry", lastActivity: "11 days ago", riskReason: "No response after 3 attempts", auditTrail: [
    { actor: "Sneha Iyer", action: "Viewed alert", timestamp: "Jul 17, 1:30 PM" },
    { actor: "Sneha Iyer", action: "Marked as handled", timestamp: "Jul 17, 1:45 PM" }
  ] },
  { id: 30, name: "Farhan Sheikh", counselor: "Sneha Iyer", program: "B.Tech CSE", stage: "Counseling", lastActivity: "7 days ago", riskReason: "Stalled 5+ days", auditTrail: [] },
  { id: 31, name: "Aisha Qureshi", counselor: "Sneha Iyer", program: "B.Des", stage: "Application", lastActivity: "2 hours ago", riskReason: null, auditTrail: [] },
  { id: 32, name: "Rudra Thakur", counselor: "Sneha Iyer", program: "MBA", stage: "Counseling", lastActivity: "3 days ago", riskReason: "Missed session, no reschedule", auditTrail: [] },
  { id: 33, name: "Ela Mathur", counselor: "Sneha Iyer", program: "B.Tech CSE", stage: "Inquiry", lastActivity: "5 hours ago", riskReason: null, auditTrail: [] },
  { id: 34, name: "Om Prakash", counselor: "Sneha Iyer", program: "B.Des", stage: "Application", lastActivity: "1 day ago", riskReason: null, auditTrail: [] }
];

export function getAditiLeads() {
  return aditiLeads.map(l => ({ ...l, counselor: CURRENT_COUNSELOR }));
}

export function getAllLeads() {
  return [...getAditiLeads(), ...otherLeads];
}

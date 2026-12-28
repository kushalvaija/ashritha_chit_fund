export type Example = { id: "example-a"|"example-b"|"example-c"; name:string; tickets:number; months:number; contribution:number; discount:number };
export const examples: Example[] = [
 {id:"example-a",name:"Example A",tickets:20,months:20,contribution:5000,discount:12000},
 {id:"example-b",name:"Example B",tickets:25,months:25,contribution:4000,discount:10000},
 {id:"example-c",name:"Example C",tickets:20,months:20,contribution:10000,discount:24000}
];
export const grossAmount=(e:Pick<Example,"tickets"|"contribution">)=>e.tickets*e.contribution;
export const netIllustration=(e:Pick<Example,"tickets"|"contribution"|"discount">)=>grossAmount(e)-e.discount;
export const formatINR=(n:number)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
export const faqs = [
 {category:"General information",q:"What is a chit fund?",a:"A chit is a financial arrangement involving a specified group of subscribers who contribute periodically for an agreed duration. The rights and obligations are governed by the applicable agreement and law."},
 {category:"Joining terminology",q:"What is a subscriber?",a:"A subscriber is a person who joins a chit arrangement and agrees to the terms documented in the applicable agreement."},
 {category:"Joining terminology",q:"What is a ticket?",a:"A ticket represents a subscriber's participation in a chit for the agreed contribution amount and duration, as described in the agreement."},
 {category:"Contributions",q:"What is a monthly contribution?",a:"It is the periodic amount payable by a subscriber under the chit agreement. Actual due dates, amounts and consequences must be confirmed from the signed agreement."},
 {category:"Selection process",q:"How is a successful subscriber selected?",a:"The selection process is governed by the chit agreement and applicable law. Review the documented procedure and seek clarification before joining."},
 {category:"Discounts and deductions",q:"What does discount mean in a chit?",a:"Discount generally refers to the amount by which the gross chit amount is reduced in the process described by the agreement. Permitted deductions and distribution must be checked in the agreement."},
 {category:"Discounts and deductions",q:"Is the illustrative net amount guaranteed?",a:"No. The figures on this website are fictional educational illustrations, not an offer, quotation, available scheme or promised payout."},
 {category:"Continuing obligations",q:"Do contributions continue after selection?",a:"Continuing obligations depend on the chit agreement. A subscriber should understand all remaining contributions, security requirements and other terms before accepting a prize amount."},
 {category:"Documents and agreements",q:"Which documents should I review?",a:"Review the proposed chit agreement, schedule of contributions, selection procedure, permitted deductions, security terms, receipts and grievance process. Ask for official written clarification."},
 {category:"Customer assistance",q:"How can I contact a verified branch?",a:"This demonstration directory contains fictional sample entries only. It does not publish verified addresses or contact numbers. Use company-approved official channels before visiting."}
];
export const glossary = [
 ["Subscriber","A person participating in a chit arrangement under an agreement."],
 ["Ticket","A unit of participation in a chit, with defined contribution and duration."],
 ["Gross amount","Ticket count multiplied by monthly contribution per ticket in the simplified examples on this site."],
 ["Discount","An illustrative reduction from the gross amount; actual treatment depends on the agreement and applicable law."],
 ["Net illustration","Gross amount minus the illustrative discount. It is not a guaranteed payout or a statement of actual obligations."],
 ["Chit agreement","The written document setting out the rights, duties, process and terms of the chit."]
] as const;
export const categories = ["All","General information","Joining terminology","Contributions","Selection process","Discounts and deductions","Continuing obligations","Documents and agreements","Customer assistance"];
export const branches = [
 {id:"sample-central",name:"Central Area — Sample Listing",area:"Central area",status:"Fictional sample"},
 {id:"sample-north",name:"North Area — Sample Listing",area:"North area",status:"Fictional sample"}
];
export const checklistDefaults = [
 "What is the full contribution schedule and due date?",
 "How is the selection process conducted and recorded?",
 "What deductions may apply, and how are they calculated?",
 "What are my continuing obligations after selection?",
 "What security, if any, is required under the agreement?",
 "Can I receive and review the complete agreement before joining?",
 "How are receipts, records and statements provided?",
 "What is the official complaints and grievance process?"
];

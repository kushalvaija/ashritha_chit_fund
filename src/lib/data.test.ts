import {describe,it,expect} from "vitest";
import {examples,grossAmount,netIllustration} from "./data";
describe("financial illustrations",()=>{
 it("calculates gross as ticket count multiplied by monthly contribution",()=>{
  expect(examples.map(grossAmount)).toEqual([100000,100000,200000]);
 });
 it("calculates net illustration as gross less discount",()=>{
  expect(examples.map(netIllustration)).toEqual([88000,90000,176000]);
 });
 it("keeps the three approved fictional inputs intact",()=>{
  expect(examples.map(e=>[e.tickets,e.months,e.contribution,e.discount])).toEqual([[20,20,5000,12000],[25,25,4000,10000],[20,20,10000,24000]]);
 });
});

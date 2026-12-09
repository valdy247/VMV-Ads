import type { Campaign, Reward, Timeline } from './types.js';

// These compile-time assertions fail if inferred schema contracts become `any`.
const valid: Campaign = {id:'c',version:'studio-v1',briefId:'b',maximumUsd:1,targetUsd:0.5};
// @ts-expect-error Unknown contract version must be rejected statically.
const wrongVersion: Campaign = {...valid,version:'unknown'};
// @ts-expect-error Real payouts are outside this workshop contract.
const realPayout: Reward = {id:'r',version:'studio-v1',publicationId:'p',simulated:false,status:'approved',amount:1};
// @ts-expect-error Export profile is constrained to 1080x1920.
const wrongWidth: Timeline = {id:'t',version:'studio-v1',width:1920,height:1920,fps:30,scenes:[]};
void [valid,wrongVersion,realPayout,wrongWidth];

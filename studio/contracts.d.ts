export type ID = string;
export interface Entity { id: ID; version: 'studio-v1' }
export interface Evidence { id: ID; text: string; source: string }
export interface Brief extends Entity { product:string; language:string; facts:Evidence[]; unknowns:string[]; seconds:number }
export interface ProductReference extends Entity { path:string; rights:string; geometry:string; colors:string[]; mandatory:string[]; forbidden:string[] }
export interface Campaign extends Entity { briefId:ID; maximumUsd:number; targetUsd:number }
export interface Concept extends Entity { approach:string; hook:string; payoff:string; risk:string }
export interface Script extends Entity { concept:string; narration:string; cta:string; disclosure:string; claims:{text:string;factId:ID}[] }
export interface Shot extends Entity { seconds:number; action:string; camera:string; lighting:string; referenceId:ID; continuityIn:string; continuityOut:string; audio:string; purpose:string; negatives:string[] }
export interface Storyboard extends Entity { scriptId:ID; shots:Shot[] }
export interface Asset extends Entity { path:string; sha256:string; rights:string; kind:'technical_demo'|'ai_generated' }
export interface Attempt { index:number; status:string; costUsd:number; error?:string }
export interface Job extends Entity { status:'PENDING'|'RUNNING'|'SUCCEEDED'|'FAILED'|'CANCELLED'; attempts:Attempt[]; costUsd:number; artifact?:string }
export interface Timeline extends Entity { width:1080; height:1920; fps:30; scenes:{id:ID;asset:string;trimStart:number;seconds:number}[] }
export interface Review extends Entity { status:'rejected'|'human_review_required'|'approved'; reviewer:string; evidence:string; artifactId:ID }
export interface Cost extends Entity { reservedUsd:number; estimatedUsd:number; billedUsd:number|null; attemptId:ID }
export interface Artifact extends Asset { timelineId:ID; commercialApproved:boolean }
export interface Publication extends Entity { artifactId:ID; url:string; status:'submitted'|'manual_review'|'verified'|'rejected'; ownerAuthorized:boolean }
export interface Reward extends Entity { publicationId:ID; simulated:true; status:'reserved'|'eligible'|'approved'|'reversed'|'expired'; amount:number }

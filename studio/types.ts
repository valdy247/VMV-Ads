import type { z } from 'zod';
import type { schemas } from './schemas.mjs';

// Schema-derived contracts: runtime validators are the single source of truth.
export type Evidence = z.infer<typeof schemas.Evidence>;
export type Brief = z.infer<typeof schemas.Brief>;
export type ProductReference = z.infer<typeof schemas.Reference>;
export type Campaign = z.infer<typeof schemas.Campaign>;
export type Concept = z.infer<typeof schemas.Concept>;
export type Plan = z.infer<typeof schemas.Plan>;
export type Script = z.infer<typeof schemas.Script>;
export type Shot = z.infer<typeof schemas.Shot>;
export type Storyboard = z.infer<typeof schemas.Storyboard>;
export type Asset = z.infer<typeof schemas.Asset>;
export type Attempt = z.infer<typeof schemas.Attempt>;
export type Job = z.infer<typeof schemas.Job>;
export type Timeline = z.infer<typeof schemas.Timeline>;
export type Review = z.infer<typeof schemas.Review>;
export type Cost = z.infer<typeof schemas.Cost>;
export type Artifact = z.infer<typeof schemas.Artifact>;
export type Publication = z.infer<typeof schemas.Publication>;
export type Reward = z.infer<typeof schemas.Reward>;

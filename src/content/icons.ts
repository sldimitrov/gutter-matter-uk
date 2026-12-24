import {
  AppWindow,
  Bird,
  Building,
  Camera,
  Droplets,
  Home,
  Layers,
  PaintBucket,
  RotateCw,
  ShieldCheck,
  Sparkles,
  Sun,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "./schema";

/** The icons the client can pick for a service in the CMS (see SERVICE_ICONS). */
export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  droplets: Droplets,
  sparkles: Sparkles,
  "paint-bucket": PaintBucket,
  wrench: Wrench,
  rotate: RotateCw,
  home: Home,
  wind: Wind,
  building: Building,
  "shield-check": ShieldCheck,
  camera: Camera,
  "app-window": AppWindow,
  sun: Sun,
  layers: Layers,
  bird: Bird,
};

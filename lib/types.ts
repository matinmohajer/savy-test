/**
 * Core data model for List Management Interface
 */

export type Item = {
  id: string;         // uuid
  title: string;      // 1..80 chars
  subtitle: string;   // 0..160 chars
  createdAt: string;  // ISO string
};


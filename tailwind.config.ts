import type { Config } from "tailwindcss";
const config: Config = {
  content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
  theme:{extend:{
    colors:{bg:"#0b0f19",panel:"#101623",line:"#20283b",muted:"#95a0b4",accent:"#7dd3fc",accent2:"#a78bfa"}
  }},
  plugins:[]
};
export default config;
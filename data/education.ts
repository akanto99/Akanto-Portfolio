import type { EducationItem } from "@/types";

export const education = {
  title: "Education",
  description: "A strong computer science foundation underpinning my engineering practice.",
  items: [
    {
      institution: "Ahsanullah University of Science and Technology",
      degree: "B.Sc. in Computer Science & Engineering",
      duration: "2017 — 2021",
    },
    {
      institution: "Shaheed Ramiz Uddin Cantonment College",
      degree: "Higher Secondary Certificate (HSC)",
      duration: "2015 — 2016",
    },
    {
      institution: "M.A Mazid School & College",
      degree: "Secondary School Certificate (SSC)",
      duration: "2013 — 2014",
    },
  ] satisfies EducationItem[],
};

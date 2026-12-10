"use client";

import "./GradeCards.scss";

export interface GradeItem {
  title: string;
  audience: string;
  status: string;
  infrastructure: string;
  outcome: string;
  variant: "grade-a" | "grade-b" | "grade-c" | "grade-d";
}

const DEFAULT_GRADES: GradeItem[] = [
  {
    title: "Grade A",
    audience: "For Financially Upper",
    status: "Profitable",
    infrastructure:
      "Investment For Infrastructure Through YESFIN Developers + Donation",
    outcome: "Profit Dividend To Investors And Grade D Institutions",
    variant: "grade-a",
  },
  {
    title: "Grade B",
    audience: "For Financially Stable",
    status: "Profitable",
    infrastructure:
      "Investment For Infrastructure Through YESFIN Developers + Donation",
    outcome: "Profit Dividend To Investors And Grade D Institutions",
    variant: "grade-b",
  },
  {
    title: "Grade C",
    audience: "For Financially Middle",
    status: "Break Even",
    infrastructure:
      "Loan For Infrastructure (Return By 10 Years) + Donation",
    outcome: "Break Even",
    variant: "grade-c",
  },
  {
    title: "Grade D",
    audience: "For Poor And Down",
    status: "Charitable",
    infrastructure: "Donation For Infrastructure",
    outcome: "Running Expense By YES India Foundation",
    variant: "grade-d",
  },
];

interface GradeCardsProps {
  grades?: GradeItem[];
}

export default function GradeCards({
  grades = DEFAULT_GRADES,
}: GradeCardsProps) {
  return (
    <div className="grade_card_container">
      {grades.map((grade) => (
        <div
          key={grade.title}
          className={`grade_box grade_box--${grade.variant}`}
        >
          <div className="grade_box_top">
            <h3 className="grade_box_title">{grade.title}</h3>
            <span className="grade_box_badge">{grade.status}</span>
          </div>

          <div className="grade_box_audience">{grade.audience}</div>

          <div className="grade_box_details">
            <div className="grade_box_detail">
              <span className="detail_label">Infrastructure</span>
              <span className="detail_value">{grade.infrastructure}</span>
            </div>
            <div className="grade_box_detail">
              <span className="detail_label">Sustainability</span>
              <span className="detail_value">{grade.outcome}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

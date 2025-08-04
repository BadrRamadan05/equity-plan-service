function generatePrompt(data) {
  return `
You are an expert in nonprofit complex giving.

Based on the following org details, write a clear and encouraging equity gift plan.

Organization: ${data.organization_name}
Mission: ${data.mission}
Type: ${data.organization_type}
Region: ${data.region}
Knows Business Owners: ${data.knows_business_owners}
Foundation Connected: ${data.foundation_connected}
Fundraising Goal Range: ${data.fundraising_goal}
Board Involved: ${data.board_involved}

Include:
- A short summary of the org
- How equity donations work
- What their gift might look like
- 3–5 roles they’ll need
- 3 action steps they can take today
- Final CTA
`;
}
module.exports = generatePrompt;

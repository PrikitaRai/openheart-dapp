const fs = require("fs");
const path = require("path");

const artifactPath = path.join(__dirname, "..", "artifacts", "contracts", "CrowdFunding.sol", "CrowdFunding.json");
const frontendTarget = path.join(__dirname, "..", "..", "frontend", "src", "abi", "CrowdFunding.json");
const backendTarget = path.join(__dirname, "..", "..", "backend", "src", "abi", "CrowdFunding.json");

if (!fs.existsSync(artifactPath)) {
  throw new Error("Compile first. Artifact not found.");
}

const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
fs.mkdirSync(path.dirname(frontendTarget), { recursive: true });
fs.mkdirSync(path.dirname(backendTarget), { recursive: true });
fs.writeFileSync(frontendTarget, JSON.stringify(artifact.abi, null, 2));
fs.writeFileSync(backendTarget, JSON.stringify(artifact.abi, null, 2));

console.log("ABI exported to frontend and backend.");

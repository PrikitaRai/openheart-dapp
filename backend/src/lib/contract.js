import { ethers } from "ethers";
import abi from "../abi/CrowdFunding.json" with { type: "json" };
const rpcUrl = process.env.RPC_URL;
const contractAddress = process.env.CONTRACT_ADDRESS;

export function getContract() {
  if (!rpcUrl || !contractAddress) {
    throw new Error("Missing RPC_URL or CONTRACT_ADDRESS in backend .env");
  }

  const provider = new ethers.JsonRpcProvider(rpcUrl);
  return new ethers.Contract(contractAddress, abi, provider);
}

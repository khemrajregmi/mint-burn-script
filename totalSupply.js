import { ethers } from "ethers";

async function getTotalSupply(rpcUrl, tokenAddress) {
    const provider = new ethers.JsonRpcProvider(rpcUrl);

    const abi = [
        "function totalSupply() view returns (uint256)"
    ];

    const token = new ethers.Contract(tokenAddress, abi, provider);

    const supply = await token.totalSupply();

    return ethers.formatUnits(supply, 18); // Human-readable format
}

// Example
getTotalSupply(
 process.env.RPC || "https://base.drpc.org",
    process.env.TOKEN_ADDRESS
).then(console.log);

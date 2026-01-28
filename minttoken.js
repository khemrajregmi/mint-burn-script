import { ethers } from "ethers";

const RPC = process.env.RPC;
const provider = new ethers.JsonRpcProvider(RPC);

const OWNER_PRIVATE_KEY = process.env.TOKEN_OWNER_PRIVATE_KEY;
const ownerWallet = new ethers.Wallet(OWNER_PRIVATE_KEY, provider);

const tokenAddress = process.env.TOKEN_ADDRESS;
const abi = [
    "function mint(address to, uint256 amount) external"
];

const contract = new ethers.Contract(tokenAddress, abi, ownerWallet);

async function mintTokens(to, amount) {
    const tx = await contract.mint(to, amount,{
        gasLimit: 100000,
    });
    console.log("Mint tx:", tx.hash);
    await tx.wait();
    console.log("Mint confirmed");
}

mintTokens("//evm address", ethers.parseUnits("//amount", 18));

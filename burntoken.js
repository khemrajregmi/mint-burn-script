import { ethers } from "ethers";
import "dotenv/config";

const RPC = process.env.RPC;
const provider = new ethers.JsonRpcProvider(RPC);

// Mint(User) HOLDER private key (token holder)
const HOLDER_PRIVATE_KEY = process.env.TOKEN_USER_PRIVATE_KEY;
const holderWallet = new ethers.Wallet(HOLDER_PRIVATE_KEY, provider);

const tokenAddress = process.env.TOKEN_ADDRESS;
const abi = [
    "function burn(uint256 amount) external"
];

const contract = new ethers.Contract(tokenAddress, abi, holderWallet);

async function burnTokens(amount) {
    const tx = await contract.burn(amount,{
        gasLimit: 100000,
    });
    console.log("Burn tx:", tx.hash);
    await tx.wait();
    console.log("Burn confirmed");
}

burnTokens(ethers.parseUnits("//burnamount", 18));
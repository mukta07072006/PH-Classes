function validOtp(otp) {
    // Your code here
    if (typeof otp === "string" && otp.length === 8 && otp.startsWith("ph-")){
        return otp;
    }
}

const ck = validOtp("ph-re121")
console.log(ck)

let omr ={
    right: 4,
    wrong: 4,
    skip: 2
}

console.log(omr.right)
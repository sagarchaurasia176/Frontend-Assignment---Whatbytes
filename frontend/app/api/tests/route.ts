import axios from "axios";
import { NextResponse } from "next/server";

const API_BASE = 'https://fakestoreapi.com';

export async function GET(){
    try{
        const response = await axios.get(`${API_BASE}/products`);
        const data = response.data;
        
        console.log("API Test - Products loaded:", data.length);
        
        return NextResponse.json({
            success: true,
            count: data.length,
            products: data
        });
        
    } catch(error) {
        console.error("API Test - Error:", error);
        
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}
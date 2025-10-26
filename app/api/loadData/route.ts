import { parseCSVText } from "@/utils/parse";
import { NextRequest } from "next/server";
import { createUsers,printAgeDistribution } from "@/db/queries/users";



// endpoint to upload the csv file to upload the users details in Database 
export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    if (!contentType.includes("multipart/form-data")) {
      return new Response(
        JSON.stringify({ message: "Invalid Content-Type. Must be multipart/form-data" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const formData = await req.formData();
    const csvFile = formData.get("file");
    
    if (!csvFile || !(csvFile instanceof File)) {
      return new Response(
        JSON.stringify({ message: "No file found" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }
    
    if(!csvFile.name.endsWith(".csv")){
      return new Response(JSON.stringify({'info':'pls upload an .csv file'}),{
        status : 400,
      });
    }

    const csvText = await csvFile.text();
    const usersData = parseCSVText(csvText);  // this is equivalient to JSON arr of User
    await createUsers(usersData);
    const resultStr = await printAgeDistribution();

    return new Response(
      JSON.stringify({'info':'Users has been created successfully !','User Age Distribution' : resultStr}),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
    
  } catch (error: any) {
    return new Response(
      JSON.stringify({ message: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
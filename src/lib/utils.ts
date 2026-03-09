import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { toast } from "react-toastify";
import { api } from "./api";
import { AxiosError } from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Initiates a file download from the given URL with the specified filename.
 *
 * @param {string} fileUrl - The URL of the file to be downloaded.
 * @param {string} fileName - The name the file should have when saved.
 */
export const downloadFile = async (fileUrl: string, fileName?: string) => {
  try {
    const responsePromise = api.get(`${fileUrl}`, {
      responseType: "blob", // Ensure the response is treated as a blob
    });
    toast.promise(responsePromise, {
      pending: "download started",
    });
    const response = await responsePromise;
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${fileName}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast.info("File downloaded");
  } catch (error) {
    const res = (error as AxiosError).response?.data as any
    if (res instanceof Blob) {
      const text = await res.text(); // Convert the Blob into text
      try {
        const jsonResponse = JSON.parse(text); // If the error is in JSON format
        const message = jsonResponse?.detail || "Something went wrong!";
        toast.error(message);
      } catch (parseError) {
        toast.error("Error parsing the error message");
      }
    } else {
      toast.error("Something went wrong!");
    }
  }
};

export function convertToISOString(input: string): string {
  if (!input) return "";
  const date = new Date(input);
  return date.toISOString().slice(0, -1);
}

export const getTime = (delta: number) => {
  const currentDate = new Date();
  currentDate.setUTCHours(currentDate.getUTCHours() + delta);
  return currentDate.toISOString()
};

export const getDate = (delta: number) => {
  const currentDate = new Date();
  currentDate.setDate(currentDate.getDate() + delta);
  return currentDate.toISOString().slice(0, 10);
}

export const keepInRange = (min: number, value: number, max: number) => {
  if(value <= min) return min;
  if(value >= max) return max;

  return value;
}

export function formatToFourDecimals(input: string): string {
  const number = parseFloat(input);
  if (isNaN(number)) {
      return '';
  }
  return number.toFixed(4);
}

export function formatToOneDecimals(input: string): string {
  const number = parseFloat(input);
  if (isNaN(number)) {
      return '';
  }
  return number.toFixed(1);
}

export function csvToJson(
  csv: string,
  delimiter = ",",
): Record<string, string>[] {
  const [headerLine, ...lines] = csv.trim().split("\n");
  const headers = headerLine.split(delimiter).map((h) => h.trim());

  return lines.map((line) => {
    const values = line.split(delimiter).map((v) => v.trim());
    const record: Record<string, string> = {};

    headers.forEach((header, i) => {
      record[header] = values[i] ?? "";
    });

    return record;
  });
}
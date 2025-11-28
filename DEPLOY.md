# Deploying VisionSoft Blog to AWS S3

This guide explains how to deploy the React Single Page Application (SPA) to an AWS S3 bucket.

## Prerequisites

-   AWS Account
-   AWS CLI installed and configured (optional, but recommended)
-   Node.js and npm installed

## 1. Build the Application

Run the build command to generate the static files.

```bash
npm run build
```

This will create a `dist` folder containing:
-   `index.html`
-   `assets/` (JavaScript and CSS)
-   `data.json` (and other public files)

## 2. Create and Configure S3 Bucket

1.  **Create Bucket**: Go to AWS Console > S3 > Create bucket. Give it a unique name (e.g., `visionsoft-blog-spa`).
2.  **Public Access**: Uncheck "Block all public access". You need the files to be publicly readable.
3.  **Static Website Hosting**:
    -   Go to the "Properties" tab.
    -   Scroll down to "Static website hosting".
    -   Click "Edit" and choose "Enable".
    -   **Index document**: `index.html`
    -   **Error document**: `index.html` (Important for React Router to handle deep links)
    -   Save changes.

## 3. Bucket Policy

Go to the "Permissions" tab and add the following Bucket Policy to allow public read access:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
        }
    ]
}
```
*Replace `YOUR-BUCKET-NAME` with your actual bucket name.*

## 4. Upload Files

### Option A: Using AWS Console
1.  Go to the "Objects" tab.
2.  Click "Upload".
3.  Drag and drop all files and folders from the `dist` directory.
4.  Click "Upload".

### Option B: Using AWS CLI
Run the following command from the project root:

```bash
aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete
```

## 5. Access the Site

Your website will be available at the endpoint provided in the "Static website hosting" section (e.g., `http://visionsoft-blog-spa.s3-website-us-east-1.amazonaws.com`).

## Updating Content

To update the blog content:
1.  Edit `public/data.json`.
2.  Re-run `npm run build`.
3.  Re-upload the files to S3.

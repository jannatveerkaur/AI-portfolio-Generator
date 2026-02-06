# How to Add OpenAI API Key

## Steps to Enable AI Enhancement:

### 1. Get Your OpenAI API Key
- Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Sign up or log in to your OpenAI account
- Click "Create new secret key"
- Copy the API key (you won't be able to see it again!)

### 2. Add the Key to Your Server

Open the file: `server/.env` and add your key:

```
PORT=3001
OPENAI_API_KEY=sk-your-actual-api-key-here
NODE_ENV=development
```

Replace `sk-your-actual-api-key-here` with your actual OpenAI API key.

### 3. Restart the Server

Stop the current server (Ctrl+C in the terminal) and restart it:

```bash
cd server
npm start
```

You should see:
```
🚀 Server running on port 3001
🤖 AI Enhancement: Enabled
🌍 Environment: development
```

### 4. Test It!

- Go to your portfolio generator
- Navigate to "About Me" section
- Write some text
- Click "Enhance with AI" button
- Watch the magic happen! ✨

## Important Notes:

⚠️ **Security**: Never commit your `.env` file to GitHub (it's already in `.gitignore`)

💰 **Cost**: OpenAI API usage costs money. Monitor your usage at [https://platform.openai.com/usage](https://platform.openai.com/usage)

🆓 **Free Tier**: New accounts get free credits, but they expire after a few months

🔄 **Without API Key**: The app still works in "mock mode" - it adds some professional polish to your text without using AI

## Need Help?

If you get any errors, check:
1. The API key is copied correctly (no extra spaces)
2. Your OpenAI account has available credits
3. The server is restarted after adding the key

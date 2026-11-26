using Microsoft.Extensions.Configuration;
using OpenAI.Responses;
using System;
using System.Threading.Tasks;

namespace Org.OpenAPITools.services
{
    public class ChatService
    {
#pragma warning disable OPENAI001 // Der Typ dient nur zu Testzwecken und kann in zukünftigen Aktualisierungen geändert oder entfernt werden. Unterdrücken Sie diese Diagnose, um fortzufahren.
        private readonly ResponsesClient _client;
#pragma warning restore OPENAI001 // Der Typ dient nur zu Testzwecken und kann in zukünftigen Aktualisierungen geändert oder entfernt werden. Unterdrücken Sie diese Diagnose, um fortzufahren.

        public ChatService(IConfiguration configuration)
        {
            var apiKey = configuration["OpenAI:ApiKey"]
                ?? throw new Exception("OpenAI API Key missing");

#pragma warning disable OPENAI001 // Der Typ dient nur zu Testzwecken und kann in zukünftigen Aktualisierungen geändert oder entfernt werden. Unterdrücken Sie diese Diagnose, um fortzufahren.
            _client = new ResponsesClient(apiKey);
#pragma warning restore OPENAI001 // Der Typ dient nur zu Testzwecken und kann in zukünftigen Aktualisierungen geändert oder entfernt werden. Unterdrücken Sie diese Diagnose, um fortzufahren.
        }

        /// <summary>
        /// Send message to API
        /// </summary>
        /// <param name="message"></param>
        /// <returns></returns>
        public async Task<string> SendMessageAsync(string message)
        {
#pragma warning disable OPENAI001 // Der Typ dient nur zu Testzwecken und kann in zukünftigen Aktualisierungen geändert oder entfernt werden. Unterdrücken Sie diese Diagnose, um fortzufahren.
            ResponseResult response = await _client.CreateResponseAsync(
                "gpt-4o-mini",
                message
            );
#pragma warning restore OPENAI001 // Der Typ dient nur zu Testzwecken und kann in zukünftigen Aktualisierungen geändert oder entfernt werden. Unterdrücken Sie diese Diagnose, um fortzufahren.

            return response.GetOutputText();
        }
    }
}

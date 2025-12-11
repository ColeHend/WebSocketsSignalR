using WebSockets.Repos;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSignalR();
builder.Services.AddCors(options =>
{
    options.AddPolicy("CorsDev", policy =>
    {
        policy
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials()
            .WithOrigins(new string[]
            {
                "http://localhost:3000",
                "http://localhost:5000",
                "https://localhost:5149"
            });
    });
});

builder.Services.AddControllers();
builder.Services.AddSpaStaticFiles(configuration =>
{
    configuration.RootPath = "wwwroot";
});

var app = builder.Build();
app.UseStaticFiles();
app.UseSpaStaticFiles();
app.UseRouting();

app.UseCors("CorsDev");
app.MapHub<TestHub>("/hubs/chatHub");
app.MapControllers();

if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

app.MapFallbackToFile("/index.html");

app.Run();

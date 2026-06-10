using Spot_The_Difference.Contracts.Responses;

namespace Spot_The_Difference.Domain.Model.DTOs
{
    public class LevelDTO
    {
        public int Id { get; set; }
        public string Image1 { get; set; }
        public string Image2 { get; set; }
        public string Question { get; set; }
        public List<AnswerResponse> Answers { get; set; } = new();
        public int CorrectAnswerId { get; set; }

        public int TimeLimitSeconds { get; set; }   

    }

}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Spot_The_Difference.Domain.Model
{
    public class DifferenceOption
    {
        public int OptionId { get; set; }
        public int RoundId { get; set; }
        public string Text { get; set; }
        public bool IsCorrect { get; set; }
    }
}

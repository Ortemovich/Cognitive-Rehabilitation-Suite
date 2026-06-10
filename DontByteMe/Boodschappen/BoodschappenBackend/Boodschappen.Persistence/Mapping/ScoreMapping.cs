using Boodschappen.API.Contracts.ScoreContracts;
using Boodschappen.Persistence.entities.Entities;

namespace Boodschappen.Persistence.Mapping;

public static class ScoreMapping
{
    public static Score ToEntity(this ScoreRequestContract contract)
    {
        return new Score
        {
            PlayerId = contract.PlayerId,
            IncorrectCheckoutAttempts = contract.IncorrectCheckoutAttempts,
            CheckListAmount = contract.CheckListAmount,
            IncorrectPaymentAttempts = contract.IncorrectPaymentAttempts,
            DurationInSeconds = contract.DurationInSeconds,
            Difficulty = contract.Difficulty
        };
    }

    public static ScoreResponseContract ToContract(this Score entity)
    {
        return new ScoreResponseContract
        {
            ScoreId = entity.ScoreId,
            PlayerId = entity.PlayerId,
            IncorrectCheckoutAttempts = entity.IncorrectCheckoutAttempts,
            CheckListAmount = entity.CheckListAmount,
            IncorrectPaymentAttempts = entity.IncorrectPaymentAttempts,
            DurationInSeconds = entity.DurationInSeconds,
            Difficulty = entity.Difficulty,
            PlayDate = entity.PlayDate
        };
    }
}
using System;
using System.Runtime.Serialization;

namespace Boodschappen.Persistence.Exceptions;

public class PlayerNotFoundException : Exception
{
    public PlayerNotFoundException(int id)
    {
    }

    public PlayerNotFoundException(string? message) : base(message)
    {
    }

    public PlayerNotFoundException(string? message, Exception? innerException) : base(message, innerException)
    {
    }

    protected PlayerNotFoundException(SerializationInfo info, StreamingContext context) : base(info, context)
    {
    }
}
